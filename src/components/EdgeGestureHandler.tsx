import { useEffect, useRef, useCallback } from 'react';
import {
  popTopModal,
  hasAnyOpenModal,
  getModalStackCount,
  consumeInternalHistoryPop,
  init3TierHistory,
  getKnownHistoryDepth,
  syncKnownHistoryDepthFromState,
  scheduleHistorySync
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
 * Unified 3-Tier System Back Handler (S-Timetable Model).
 * Does NOT register any in-app touch/swipe listeners on mobile/tablet screens —
 * relies exclusively on the device OS system Back gesture / Back button (popstate) and Escape key.
 *
 * - TẦNG 1 (Ưu tiên cao nhất): Đang mở thẻ/form chi tiết, modal, drawer, popup
 *   -> Đóng lớp trên cùng và quay lại lớp ngay bên dưới.
 * - TẦNG 2: Không có lớp phủ nào mở và đang ở trang chức năng (Cơ thể, Bệnh lý, Dược liệu, Luyện tập)
 *   -> Quay thẳng về Trang chủ Tổng quan (Tầng 3).
 * - TẦNG 3: Đang ở Trang chủ Tổng quan (Home) và không có lớp phủ mở
 *   -> Trả quyền thoát ứng dụng về hệ điều hành điện thoại.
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
    navigateToView
  });

  useEffect(() => {
    latestStateRef.current = {
      activeView,
      hasActiveModalOrDrawer,
      closeActiveModalOrDrawer,
      onBack,
      navigateToView
    };
  });

  const checkIsAnyModalActive = useCallback((): boolean => {
    if (latestStateRef.current.hasActiveModalOrDrawer) return true;
    if (getModalStackCount() > 0) return true;
    if (hasAnyOpenModal()) return true;
    if (typeof document !== 'undefined') {
      if (document.body.getAttribute('data-has-modal') === 'true') return true;
      if (
        document.querySelector(
          '[data-modal="true"]:not([data-non-modal="true"]), [role="dialog"]:not([data-non-modal="true"]), [aria-modal="true"]:not([data-non-modal="true"])'
        )
      ) {
        return true;
      }

      const fixedOverlays = document.querySelectorAll('.fixed.inset-0');
      for (let i = 0; i < fixedOverlays.length; i++) {
        const el = fixedOverlays[i] as HTMLElement;
        if (el.getAttribute('data-non-modal') === 'true') continue;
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

  const executeUnifiedBackAction = useCallback(
    (source: 'popstate' | 'escape_key'): boolean => {
      const now = Date.now();
      if (now - lastActionTimestampRef.current < 160) {
        return true;
      }
      lastActionTimestampRef.current = now;

      const s = latestStateRef.current;
      const isFromPopState = source === 'popstate';
      const hasModal = checkIsAnyModalActive();

      // TẦNG 1: Đóng lớp trên cùng đang mở (modal / drawer / form / thẻ chi tiết)
      if (hasModal) {
        const popped = popTopModal(isFromPopState);
        if (popped) {
          return true;
        }

        if (s.hasActiveModalOrDrawer) {
          s.closeActiveModalOrDrawer();
          scheduleHistorySync();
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
            '[data-modal="true"] button[aria-label*="Đóng"], [data-modal="true"] button[aria-label*="Close"], [role="dialog"] button[aria-label*="Đóng"], [role="dialog"] button[aria-label*="Close"]'
          ) as HTMLButtonElement | null;
          if (closeBtn) {
            closeBtn.click();
            return true;
          }
        }

        return true;
      }

      // TẦNG 2: Không có lớp phủ mở và đang ở trang con -> quay thẳng về Tổng quan (Tầng 3)
      if (s.activeView && s.activeView !== 'home') {
        s.navigateToView('home', { fromPopState: isFromPopState });
        return true;
      }

      // TẦNG 3: Đang ở Tổng quan -> trả về hệ thống để thoát ứng dụng
      if (isFromPopState) {
        exitApplication();
      }
      return false;
    },
    [checkIsAnyModalActive]
  );

  const executeUnifiedBackActionRef = useRef(executeUnifiedBackAction);
  useEffect(() => {
    executeUnifiedBackActionRef.current = executeUnifiedBackAction;
  }, [executeUnifiedBackAction]);

  useEffect(() => {
    init3TierHistory();

    const handlePopState = (event: PopStateEvent) => {
      const prevDepth = getKnownHistoryDepth();
      const newDepth = syncKnownHistoryDepthFromState(event.state);

      if (consumeInternalHistoryPop()) {
        return;
      }

      // Ignore Forward browser button moves; keep history reconciled with React UI
      if (newDepth > prevDepth) {
        scheduleHistorySync();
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
