/**
 * Application Exit utility supporting native mobile bridges & PWA/browser fallback
 * - Capacitor.Plugins.App.exitApp()
 * - navigator.app.exitApp() (Cordova / PhoneGap)
 * - window.Android.exitApp() (Android WebView JavascriptInterface)
 * - window.webkit.messageHandlers.exitApp (iOS WKWebView)
 * - window.close() (PWA / Standalone)
 * Returns true if a native bridge handled the exit immediately.
 */
export const exitApplication = (): boolean => {
  try {
    const w = window as any;

    if (typeof w.Capacitor?.Plugins?.App?.exitApp === 'function') {
      w.Capacitor.Plugins.App.exitApp();
      return true;
    }

    if (typeof w.navigator?.app?.exitApp === 'function') {
      w.navigator.app.exitApp();
      return true;
    }

    if (typeof w.Android?.exitApp === 'function') {
      w.Android.exitApp();
      return true;
    }

    if (typeof w.webkit?.messageHandlers?.exitApp?.postMessage === 'function') {
      w.webkit.messageHandlers.exitApp.postMessage({});
      return true;
    }
  } catch (err) {
    console.error('Error invoking native exit:', err);
  }

  try {
    window.close();
  } catch {}

  return false;
};
