type CloseHandler = () => void;

export interface ModalEntry {
  id: string;
  close: CloseHandler;
  pageTitle?: string;
  modalName?: string;
}

// Global modal stack to track all active cards, drawers, popups, and sub-views (Tầng 1)
const activeModalStack: ModalEntry[] = [];

// Counter of pushed modal history entries to guarantee 1:1 balance without double pops
let modalHistoryCount = 0;

// Counter of pending internal history.back() calls so rapid transitions don't leak popstate events
let internalHistoryPopCount = 0;

export const markInternalHistoryPop = (): void => {
  internalHistoryPopCount++;
};

export const consumeInternalHistoryPop = (): boolean => {
  if (internalHistoryPopCount > 0) {
    internalHistoryPopCount--;
    return true;
  }
  return false;
};

/**
 * Register an active modal/form/card in the global stack.
 * If already registered (e.g. re-renders of parent or child), only update handler, DO NOT re-push history!
 */
export const registerModal = (
  id: string, 
  close: CloseHandler, 
  options?: { pageTitle?: string; modalName?: string }
): (() => void) => {
  const existingIndex = activeModalStack.findIndex(item => item.id === id);
  
  if (existingIndex !== -1) {
    // Already in stack (component re-render): update callback without re-pushing history!
    activeModalStack[existingIndex].close = close;
    if (options?.pageTitle) activeModalStack[existingIndex].pageTitle = options.pageTitle;
    if (options?.modalName) activeModalStack[existingIndex].modalName = options.modalName;
    return () => unregisterModal(id);
  }

  // New modal opening: add to stack
  activeModalStack.push({ 
    id, 
    close,
    pageTitle: options?.pageTitle,
    modalName: options?.modalName
  });

  if (typeof document !== 'undefined') {
    document.body.setAttribute('data-has-modal', 'true');
  }
  
  // Synchronize browser history (Tầng 1) so native edge swipe or Back button pops modal without closing app
  try {
    if (typeof window !== 'undefined' && window.history && window.history.pushState) {
      modalHistoryCount++;
      const modalHash = '#modal-' + encodeURIComponent(id);
      window.history.pushState(
        { tier: 1, modalId: id, modalName: options?.modalName, timestamp: Date.now() }, 
        '', 
        modalHash
      );
    }
  } catch (err) {
    console.error('History push error:', err);
  }

  window.dispatchEvent(new CustomEvent('modal-stack-change', { 
    detail: { 
      count: activeModalStack.length,
      topModal: activeModalStack[activeModalStack.length - 1]
    } 
  }));

  return () => {
    unregisterModal(id);
  };
};

/**
 * Unregister modal when it unmounts or is closed via UI button (e.g. 'X' button)
 */
export const unregisterModal = (id: string): void => {
  const index = activeModalStack.findIndex(item => item.id === id);
  if (index !== -1) {
    const wasTop = index === activeModalStack.length - 1;
    activeModalStack.splice(index, 1);
    
    // Only unwind browser history when either:
    // - the stack is now empty (unwind all accumulated modal entries in one jump), OR
    // - this was the topmost modal and its hash is currently active (step back 1)
    if (modalHistoryCount > 0) {
      try {
        const expectedHash = '#modal-' + encodeURIComponent(id);
        const currentHash = typeof window !== 'undefined' ? window.location.hash : '';

        if (activeModalStack.length === 0 && currentHash.startsWith('#modal-')) {
          const steps = modalHistoryCount;
          modalHistoryCount = 0;
          markInternalHistoryPop();
          if (steps > 1) {
            window.history.go(-steps);
          } else {
            window.history.back();
          }
        } else if (wasTop && currentHash === expectedHash) {
          modalHistoryCount--;
          markInternalHistoryPop();
          window.history.back();
        }
      } catch (e) {
        console.error(e);
      }
    }
  }

  if (activeModalStack.length === 0 && typeof document !== 'undefined') {
    document.body.removeAttribute('data-has-modal');
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('modal-stack-change', { 
      detail: { 
        count: activeModalStack.length,
        topModal: activeModalStack.length > 0 ? activeModalStack[activeModalStack.length - 1] : null
      } 
    }));
  }
};

/**
 * Pops and closes the top active modal.
 * @param fromPopState Set to true if triggered by native browser popstate (to avoid double history.back())
 */
export const popTopModal = (fromPopState = false): ModalEntry | null => {
  if (activeModalStack.length > 0) {
    const top = activeModalStack.pop()!;
    
    if (activeModalStack.length === 0 && typeof document !== 'undefined') {
      document.body.removeAttribute('data-has-modal');
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('modal-stack-change', { 
        detail: { 
          count: activeModalStack.length,
          topModal: activeModalStack.length > 0 ? activeModalStack[activeModalStack.length - 1] : null
        } 
      }));
    }

    if (!fromPopState && modalHistoryCount > 0) {
      try {
        if (typeof window !== 'undefined' && window.history && window.location.hash.startsWith('#modal-')) {
          if (activeModalStack.length === 0) {
            const steps = modalHistoryCount;
            modalHistoryCount = 0;
            markInternalHistoryPop();
            if (steps > 1) {
              window.history.go(-steps);
            } else {
              window.history.back();
            }
          } else {
            modalHistoryCount--;
            markInternalHistoryPop();
            window.history.back();
          }
        }
      } catch (e) {
        console.error(e);
      }
    } else if (fromPopState && modalHistoryCount > 0) {
      modalHistoryCount--;
      // Clean up any orphaned intermediate modal history entries if stack is now empty
      if (activeModalStack.length === 0 && modalHistoryCount > 0) {
        const orphanedSteps = modalHistoryCount;
        modalHistoryCount = 0;
        try {
          if (typeof window !== 'undefined' && window.history && window.location.hash.startsWith('#modal-')) {
            markInternalHistoryPop();
            window.history.go(-orphanedSteps);
          }
        } catch {}
      }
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

  // Fallback: If stack is empty but a modal/dialog overlay exists in the DOM
  if (typeof document !== 'undefined') {
    const domModal = document.querySelector(
      '[data-modal="true"], [role="dialog"], [aria-modal="true"], .fixed.inset-0:not([class*="pointer-events-none"]):not([class*="z-\\[9999999\\]"]):not([class*="z-\\[99999\\]"])'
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
    '[data-modal="true"], [role="dialog"], [aria-modal="true"], .fixed.inset-0:not([class*="pointer-events-none"]):not([class*="z-\\[9999999\\]"]):not([class*="z-\\[99999\\]"])'
  );
};
