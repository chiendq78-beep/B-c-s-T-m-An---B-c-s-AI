type CloseHandler = () => void;

export interface ModalEntry {
  id: string;
  close: CloseHandler;
  pageTitle?: string;
  modalName?: string;
}

interface Tier3HistoryState {
  __sTier3: true;
  tier: 1 | 2 | 3;
  depth: number;
  view: string;
  modalId?: string;
  timestamp: number;
}

// Global Tier 1 modal stack (overlays, drawers, detail cards, popups, fullscreen viewers)
const activeModalStack: ModalEntry[] = [];

// Current root/sub-page view (Tier 3 = 'home', Tier 2 = 'anatomy' | 'disease' | 'herb' | 'health')
let currentTierView = 'home';

// Synchronized browser history depth mirror
let knownHistoryDepth = 0;
let historyInitialized = false;
let syncScheduled = false;

// Internal pop suppression with safety auto-expiry so failed/skipped pops never swallow real user Back gestures
let internalPopPending = false;
let internalPopTimer: ReturnType<typeof setTimeout> | null = null;

const clearInternalPopFlag = () => {
  internalPopPending = false;
  if (internalPopTimer) {
    clearTimeout(internalPopTimer);
    internalPopTimer = null;
  }
};

export const markInternalHistoryPop = (): void => {
  internalPopPending = true;
  if (internalPopTimer) {
    clearTimeout(internalPopTimer);
  }
  internalPopTimer = setTimeout(() => {
    internalPopPending = false;
    internalPopTimer = null;
  }, 450);
};

export const consumeInternalHistoryPop = (): boolean => {
  if (internalPopPending) {
    clearInternalPopFlag();
    return true;
  }
  return false;
};

export const getKnownHistoryDepth = (): number => knownHistoryDepth;

export const syncKnownHistoryDepthFromState = (state: any): number => {
  const depth =
    state && state.__sTier3 && typeof state.depth === 'number'
      ? Math.max(0, state.depth)
      : 0;
  knownHistoryDepth = depth;
  return depth;
};

const getDesiredDepth = (): number => {
  const baseDepth = currentTierView !== 'home' ? 1 : 0;
  return baseDepth + activeModalStack.length;
};

const buildStateForLevel = (levelDepth: number): Tier3HistoryState => {
  const isSubView = currentTierView !== 'home';
  const baseDepth = isSubView ? 1 : 0;

  if (levelDepth === 0) {
    return {
      __sTier3: true,
      tier: 3,
      depth: 0,
      view: 'home',
      timestamp: Date.now()
    };
  }

  if (isSubView && levelDepth === 1) {
    return {
      __sTier3: true,
      tier: 2,
      depth: 1,
      view: currentTierView,
      timestamp: Date.now()
    };
  }

  const modalIndex = levelDepth - baseDepth - 1;
  const modal = activeModalStack[modalIndex] || activeModalStack[activeModalStack.length - 1];
  return {
    __sTier3: true,
    tier: 1,
    depth: levelDepth,
    view: currentTierView,
    modalId: modal?.id,
    timestamp: Date.now()
  };
};

const buildUrlForState = (state: Tier3HistoryState): string => {
  if (typeof window === 'undefined') return '';
  const base = window.location.pathname + window.location.search;
  if (state.tier === 3) {
    return base;
  }
  if (state.tier === 2) {
    return `${base}#${state.view}`;
  }
  return `${base}#modal-${encodeURIComponent(state.modalId || 'layer')}`;
};

const performHistoryReconcile = (): void => {
  syncScheduled = false;
  if (typeof window === 'undefined' || !window.history) return;

  if (!historyInitialized) {
    init3TierHistory();
  }

  const desiredDepth = getDesiredDepth();

  try {
    if (desiredDepth > knownHistoryDepth) {
      // Push intermediate layers cleanly if multiple layers opened in the same commit
      for (let d = knownHistoryDepth + 1; d <= desiredDepth; d++) {
        const nextState = buildStateForLevel(d);
        const nextUrl = buildUrlForState(nextState);
        window.history.pushState(nextState, '', nextUrl);
      }
      knownHistoryDepth = desiredDepth;
    } else if (desiredDepth < knownHistoryDepth) {
      // Closed via UI button / bottom nav -> unwind browser history cleanly in one jump
      const delta = desiredDepth - knownHistoryDepth;
      knownHistoryDepth = desiredDepth;
      markInternalHistoryPop();
      window.history.go(delta);
    } else {
      // Same depth (e.g., switching Tier 2 views or swapping modals in same commit)
      const topState = buildStateForLevel(desiredDepth);
      const topUrl = buildUrlForState(topState);
      window.history.replaceState(topState, '', topUrl);
    }
  } catch (err) {
    console.error('3-tier history sync error:', err);
  }
};

export const scheduleHistorySync = (): void => {
  if (syncScheduled || typeof window === 'undefined') return;
  syncScheduled = true;
  queueMicrotask(performHistoryReconcile);
};

export const init3TierHistory = (): void => {
  if (typeof window === 'undefined' || !window.history) return;
  historyInitialized = true;
  try {
    const desiredDepth = getDesiredDepth();
    const state = buildStateForLevel(desiredDepth);
    const url = buildUrlForState(state);
    window.history.replaceState(state, '', url);
    knownHistoryDepth = desiredDepth;
  } catch (err) {
    console.error('Init 3-tier history error:', err);
  }
};

export const setActiveTierView = (view: string, options?: { fromPopState?: boolean }): void => {
  currentTierView = view || 'home';
  if (options?.fromPopState) {
    // popstate already stepped history; just ensure the landed entry metadata matches
    scheduleHistorySync();
    return;
  }
  scheduleHistorySync();
};

const notifyStackChange = () => {
  if (typeof window === 'undefined') return;
  if (typeof document !== 'undefined') {
    if (activeModalStack.length > 0) {
      document.body.setAttribute('data-has-modal', 'true');
    } else {
      document.body.removeAttribute('data-has-modal');
    }
  }
  window.dispatchEvent(
    new CustomEvent('modal-stack-change', {
      detail: {
        count: activeModalStack.length,
        topModal: activeModalStack.length > 0 ? activeModalStack[activeModalStack.length - 1] : null
      }
    })
  );
};

/**
 * Register an active Tier 1 modal/drawer/card/popup in the global stack.
 * History synchronization runs once after React commits so rapid swaps never race.
 */
export const registerModal = (
  id: string,
  close: CloseHandler,
  options?: { pageTitle?: string; modalName?: string }
): (() => void) => {
  const existingIndex = activeModalStack.findIndex((item) => item.id === id);

  if (existingIndex !== -1) {
    activeModalStack[existingIndex].close = close;
    if (options?.pageTitle) activeModalStack[existingIndex].pageTitle = options.pageTitle;
    if (options?.modalName) activeModalStack[existingIndex].modalName = options.modalName;
    return () => unregisterModal(id);
  }

  activeModalStack.push({
    id,
    close,
    pageTitle: options?.pageTitle,
    modalName: options?.modalName
  });

  notifyStackChange();
  scheduleHistorySync();

  return () => {
    unregisterModal(id);
  };
};

/**
 * Unregister modal when closed via UI button or component unmount.
 */
export const unregisterModal = (id: string): void => {
  const index = activeModalStack.findIndex((item) => item.id === id);
  if (index !== -1) {
    activeModalStack.splice(index, 1);
    notifyStackChange();
    scheduleHistorySync();
  }
};

/**
 * Pops and closes the top active Tier 1 modal.
 */
export const popTopModal = (fromPopState = false): ModalEntry | null => {
  if (activeModalStack.length > 0) {
    const top = activeModalStack.pop()!;
    notifyStackChange();

    if (!fromPopState) {
      scheduleHistorySync();
    } else {
      // Wait for React unmount/state updates, then ensure URL matches remaining depth without extra go()
      scheduleHistorySync();
    }

    if (top && typeof top.close === 'function') {
      try {
        top.close();
      } catch (err) {
        console.error('Error closing modal:', err);
      }
    }
    return top;
  }

  // Fallback for any unregistered dialog overlay in DOM
  if (typeof document !== 'undefined') {
    const domModal = document.querySelector(
      '[data-modal="true"]:not([data-non-modal="true"]), [role="dialog"]:not([data-non-modal="true"]), [aria-modal="true"]:not([data-non-modal="true"])'
    ) as HTMLElement | null;

    if (domModal) {
      const closeBtn = domModal.querySelector(
        'button[aria-label*="Back"], button[aria-label*="Quay lại"], button[aria-label*="Đóng"], button[aria-label*="Close"], button[title*="Quay lại"], button[title*="Đóng"]'
      ) as HTMLButtonElement | null;
      if (closeBtn) {
        closeBtn.click();
        return { id: 'dom-modal-btn', close: () => {}, pageTitle: 'Menu gốc', modalName: 'Cửa sổ chức năng' };
      }

      window.dispatchEvent(new CustomEvent('app-back-press', { cancelable: true }));
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

      return { id: 'dom-modal-dispatched', close: () => {}, pageTitle: 'Menu gốc', modalName: 'Cửa sổ chức năng' };
    }
  }

  return null;
};

export const getTopModal = (): ModalEntry | null => {
  if (activeModalStack.length > 0) {
    return activeModalStack[activeModalStack.length - 1];
  }
  return null;
};

export const getModalStackCount = (): number => {
  return activeModalStack.length;
};

export const hasAnyOpenModal = (): boolean => {
  if (activeModalStack.length > 0) return true;
  if (typeof document === 'undefined') return false;
  return !!document.querySelector(
    '[data-modal="true"]:not([data-non-modal="true"]), [role="dialog"]:not([data-non-modal="true"]), [aria-modal="true"]:not([data-non-modal="true"])'
  );
};
