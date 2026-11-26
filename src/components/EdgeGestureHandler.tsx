import { useEffect, useRef, useCallback } from 'react';
import {
  popTopModal,
  hasAnyOpenModal,
  getModalStackCount,
  consumeInternalHistoryPop,
  markInternalHistoryPop
} from '../utils/modalManager';
import { exitApplication } from '../utils/appExit';

interface EdgeGestureHandlerProps {
  onBack?: () => boolean;
  onForward?: () => boolean;
  canGoBack?: boolean;
  canGoForward?: boolean;
  hasActiveModalOrDrawer: boolean;
  closeActiveModalOrDrawer: () => void;
  currentViewTitle?: string;
  previousViewTitle?: string;
  nextViewTitle?: string;
  activeView?: string;
  navigateToView: (view: any, options?: any) => void;
}

/**
 * Native System Back Navigation Handler (chỉ dùng cử chỉ/nút Back mặc định của điện thoại qua History API)
 *
 * - TẦNG 1 (Ưu tiên cao nhất): Khi đang mở thẻ/form chi tiết, modal, drawer hay popup
 *   -> Cử chỉ Back của điện thoại (popstate) sẽ đóng thẻ/form đó và quay về trang gốc.
 *
 * - TẦNG 2: Khi không có thẻ nào mở và đang ở trang con (Cơ thể, Bệnh lý, Dược liệu, Luyện tập)
 *   -> Cử chỉ Back của điện thoại (popstate) sẽ quay về Menu gốc Tổng quan (Home).
 *
 * - TẦNG 3: Khi đang ở Menu gốc Tổng quan (Home) và không có thẻ mở
 *   -> Không giữ history giả, để hệ điều hành điện thoại trực tiếp xử lý đóng/thoát ứng dụng.
 */
export default function EdgeGestureHandler({
  onBack,
  hasActiveModalOrDrawer,
  closeActiveModalOrDrawer,
  activeView = 'home',
  navigateToView
}: EdgeGestureHandlerProps) {
  const latestStateRef = useRef({
    activeView,
    hasActiveModalOrDrawer,
    closeActiveModalOrDrawer,
    onBack,
    navigateToView,
  });

  useEffect(() => {
    latestStateRef.current = {
      activeView,
      hasActiveModalOrDrawer,
      closeActiveModalOrDrawer,
      onBack,
      navigateToView,
    };
  });

  const checkIsAnyModalActive = useCallback((): boolean => {
    if (latestStateRef.current.hasActiveModalOrDrawer) return true;
    if (getModalStackCount() > 0) return true;
    if (hasAnyOpenModal()) return true;
    if (typeof document !== 'undefined') {
      if (document.body.getAttribute('data-has-modal') === 'true') return true;
      if (document.querySelector('[data-modal="true"], [role="dialog"], [aria-modal="true"]')) return true;

      const fixedOverlays = document.querySelectorAll('.fixed.inset-0');
      for (let i = 0; i < fixedOverlays.length; i++) {
        const el = fixedOverlays[i] as HTMLElement;
        if (el.classList.contains('pointer-events-none')) continue;
        const style = window.getComputedStyle(el);
        if (
          style.display === 'none' ||
          style.visibility === 'hidden' ||
          style.opacity === '0' ||
          style.pointerEvents === 'none'
        ) {
          continue;
        }
        if (el.offsetParent !== null || el.offsetWidth > 0 || el.offsetHeight > 0) {
          return true;
        }
      }
    }
    return false;
  }, []);

  const lastActionTimestampRef = useRef<number>(0);

  const executeUnifiedBackAction = useCallback((source: 'popstate' | 'escape_key'): boolean => {
    const now = Date.now();
    if (now - lastActionTimestampRef.current < 200) {
      return true;
    }
    lastActionTimestampRef.current = now;

    const s = latestStateRef.current;
    const isFromPopState = source === 'popstate';
    const hasModal = checkIsAnyModalActive();

    // TẦNG 1: Đóng thẻ / form / modal / drawer đang mở
    if (hasModal) {
      const popped = popTopModal(isFromPopState);
      if (popped) {
        return true;
      }

      if (s.hasActiveModalOrDrawer) {
        s.closeActiveModalOrDrawer();
        if (!isFromPopState && typeof window !== 'undefined' && window.location.hash.startsWith('#modal-')) {
          try {
            markInternalHistoryPop();
            window.history.back();
          } catch {}
        }
        return true;
      }

      if (s.onBack) {
        const handled = s.onBack();
        if (handled) return true;
      }

      window.dispatchEvent(new CustomEvent('app-back-press', { cancelable: true }));
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

      if (typeof document !== 'undefined') {
        const closeBtn = document.querySelector(
          '[data-modal="true"] button[aria-label*="Đóng"], [data-modal="true"] button[aria-label*="Close"], [role="dialog"] button[aria-label*="Đóng"], [role="dialog"] button[aria-label*="Close"], .fixed.inset-0 button[aria-label*="Đóng"], .fixed.inset-0 button[aria-label*="Close"]'
        ) as HTMLButtonElement | null;
        if (closeBtn) {
          closeBtn.click();
          return true;
        }
      }

      return true;
    }

    // TẦNG 2: Không có thẻ mở và đang ở trang con -> quay về Tổng quan
    if (s.activeView && s.activeView !== 'home') {
      s.navigateToView('home', { fromPopState: isFromPopState });
      return true;
    }

    // TẦNG 3: Đang ở trang gốc Tổng quan -> để hệ thống điện thoại tự đóng/thoát
    if (isFromPopState) {
      exitApplication();
    }
    return false;
  }, [checkIsAnyModalActive]);

  const executeUnifiedBackActionRef = useRef(executeUnifiedBackAction);
  useEffect(() => {
    executeUnifiedBackActionRef.current = executeUnifiedBackAction;
  }, [executeUnifiedBackAction]);

  useEffect(() => {
    // Khởi tạo trạng thái history gốc cho Tầng 3 (Tổng quan)
    try {
      if (typeof window !== 'undefined' && window.history) {
        const hash = window.location.hash;
        const isSubView = hash && hash !== '#' && hash !== '#overview' && hash !== '#home';

        if (!window.history.state || !window.history.state.initialized) {
          if (isSubView) {
            window.history.replaceState({ tier: 3, view: 'home', initialized: true }, '', window.location.pathname);
            window.history.pushState({ tier: 2, view: latestStateRef.current.activeView, initialized: true }, '', window.location.href);
          } else {
            window.history.replaceState({ tier: 3, view: 'home', initialized: true }, '', window.location.href);
          }
        }
      }
    } catch {}

    const handlePopState = () => {
      if (consumeInternalHistoryPop()) {
        return;
      }
      executeUnifiedBackActionRef.current('popstate');
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        executeUnifiedBackActionRef.current('escape_key');
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}
