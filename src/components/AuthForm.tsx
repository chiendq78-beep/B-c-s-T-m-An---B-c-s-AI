import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import {
  Mail,
  Lock,
  User,
  Loader2,
  Activity,
  AlertCircle,
  CheckCircle2,
  X,
  ArrowLeft,
  Eye,
  EyeOff,
  Info,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { registerModal } from '../utils/modalManager';

interface AuthFormProps {
  onClose?: () => void;
  onSuccess?: () => void;
}

export default function AuthForm({ onClose, onSuccess }: AuthFormProps) {
  const {
    user,
    authError,
    clearAuthError,
    signInWithGoogle,
    signUpWithEmail,
    signInWithEmail,
    sendPasswordReset
  } = useAuth();

  const [mode, setMode] = useState<'quick' | 'register' | 'forgot'>('quick');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // UI States
  const [loading, setLoading] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [googleStatusText, setGoogleStatusText] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isAndroid = /Android/i.test(ua);
  // Embedded WebViews & In-App browsers (Zalo, Facebook, Messenger, TikTok, Android ; wv))
  const isInAppBrowser = /FBAN|FBAV|Instagram|Line|LineApp|MicroMessenger|Zalo|TikTok|BytedanceWebview|Snapchat/i.test(ua);
  const isAndroidWebView = /;\s*wv\)/i.test(ua);
  const isEmbeddedBrowser = isInAppBrowser || isAndroidWebView;

  const externalBrowserHref =
    typeof window !== 'undefined' && isAndroid
      ? `intent://${window.location.host}${window.location.pathname}${window.location.search}#Intent;scheme=https;action=android.intent.action.VIEW;end`
      : typeof window !== 'undefined'
        ? window.location.href
        : '#';

  // Ensure previously stored email is not pre-filled into the Account input
  useEffect(() => {
    try {
      localStorage.removeItem('tam_an_last_email');
    } catch {}
  }, []);

  // Surface any context auth error (e.g. from redirect callback)
  useEffect(() => {
    if (authError) {
      setErrorMsg(authError);
    }
  }, [authError]);

  // Close automatically if auth becomes non-anonymous (e.g. background auth completes)
  useEffect(() => {
    if (user && !user.isAnonymous && !successMsg) {
      setSuccessMsg(`Đã đăng nhập: ${user.email || user.displayName || 'Google'}`);
      const timer = setTimeout(() => {
        onSuccess?.();
        onClose?.();
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [user, successMsg, onSuccess, onClose]);

  // Close on Escape or Android Back Gesture
  useEffect(() => {
    if (!onClose) return;
    const unregister = registerModal('auth-page-modal', onClose, {
      pageTitle: 'Tổng quan',
      modalName: 'Đăng nhập tài khoản'
    });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const handleBackPress = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('app-back-press', handleBackPress);
    return () => {
      unregister();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('app-back-press', handleBackPress);
    };
  }, [onClose]);

  // Google Popup Sign-In
  const handleGooglePopupSignIn = async () => {
    setErrorMsg(null);
    clearAuthError();
    setSuccessMsg(null);
    setLoadingGoogle(true);
    setGoogleStatusText('Đang mở cửa sổ đăng nhập Google...');

    try {
      const outcome = await signInWithGoogle(false);
      if (outcome.user && !outcome.user.isAnonymous) {
        setSuccessMsg('Đăng nhập tài khoản Google thành công!');
        setTimeout(() => {
          onSuccess?.();
          onClose?.();
        }, 450);
      }
    } catch (err: any) {
      console.warn('Google popup sign-in error:', err);
      setErrorMsg(
        err?.message || 'Đăng nhập bằng tài khoản Google không thành công. Bạn hãy thử lại hoặc mở bằng trình duyệt Chrome / Safari.'
      );
    } finally {
      setLoadingGoogle(false);
      setGoogleStatusText(null);
    }
  };

  const handleCopyAppLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setErrorMsg('Không thể sao chép tự động. Bạn hãy sao chép địa chỉ web từ thanh địa chỉ để mở bằng Chrome.');
    }
  };

  // Quick Submit (Works for email and password)
  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Vui lòng nhập địa chỉ tài khoản/Gmail hợp lệ (ví dụ: tenban@gmail.com).');
      return;
    }

    if (!password) {
      setErrorMsg('Vui lòng nhập mật khẩu, hoặc bấm nút "Đăng nhập tài khoản Google" ở phía dưới.');
      return;
    }

    setLoading(true);
    try {
      await signInWithEmail(cleanEmail, password);
      setSuccessMsg(`Đăng nhập thành công tài khoản ${cleanEmail}!`);
      setTimeout(() => {
        onSuccess?.();
        onClose?.();
      }, 500);
    } catch (err: any) {
      console.error('Login error:', err);
      let localizedError = 'Không thể đăng nhập. Vui lòng thử lại sau.';
      switch (err.code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
          localizedError = 'Mật khẩu hoặc tài khoản chưa chính xác. Nếu bạn thường dùng Google để đăng nhập, hãy bấm nút "Đăng nhập tài khoản Google" phía dưới.';
          break;
        case 'auth/user-not-found':
          localizedError = 'Chưa tìm thấy tài khoản với email này. Bạn hãy chuyển sang tab "Tạo tài khoản" hoặc bấm "Đăng nhập tài khoản Google".';
          break;
        case 'auth/invalid-email':
          localizedError = 'Định dạng địa chỉ tài khoản không hợp lệ.';
          break;
        case 'auth/network-request-failed':
          localizedError = 'Mất kết nối mạng. Vui lòng kiểm tra kết nối Internet.';
          break;
        case 'auth/too-many-requests':
          localizedError = 'Bạn đã thử đăng nhập quá nhiều lần. Vui lòng đợi ít phút hoặc đổi mật khẩu.';
          break;
        case 'auth/operation-not-allowed':
          localizedError = 'Đăng nhập bằng mật khẩu chưa được bật. Vui lòng bấm nút "Đăng nhập tài khoản Google" phía dưới.';
          break;
        default:
          if (err.message) localizedError = err.message;
      }
      setErrorMsg(localizedError);
    } finally {
      setLoading(false);
    }
  };

  // Detailed Registration Submit
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }

    if (!fullName.trim()) {
      setErrorMsg('Vui lòng điền họ và tên của bạn.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Mật khẩu phải có độ dài tối thiểu 6 ký tự.');
      return;
    }

    setLoading(true);
    try {
      await signUpWithEmail(cleanEmail, password, fullName.trim(), 'user');
      setSuccessMsg('Đăng ký tài khoản thành công! Đang đăng nhập...');
      setTimeout(() => {
        onSuccess?.();
        onClose?.();
      }, 600);
    } catch (err: any) {
      console.error(err);
      let localizedError = 'Lỗi hệ thống. Vui lòng thử lại sau.';
      if (err.code === 'auth/email-already-in-use') {
        localizedError = 'Gmail này đã được đăng ký. Bạn hãy chuyển sang tab "Đăng nhập" hoặc dùng nút "Đăng nhập tài khoản Google" nhé.';
      } else if (err.code === 'auth/invalid-email') {
        localizedError = 'Định dạng email không hợp lệ.';
      } else if (err.code === 'auth/operation-not-allowed') {
        localizedError = 'Tính năng đăng ký bằng mật khẩu chưa bật. Vui lòng bấm "Đăng nhập tài khoản Google" phía dưới để vào nhanh.';
      } else if (err.message) {
        localizedError = err.message;
      }
      setErrorMsg(localizedError);
    } finally {
      setLoading(false);
    }
  };

  // Password Reset Handler
  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Vui lòng nhập địa chỉ Gmail bạn muốn nhận liên kết khôi phục.');
      return;
    }

    setLoading(true);
    try {
      await sendPasswordReset(cleanEmail);
      setSuccessMsg(`Đã gửi thư hướng dẫn đặt lại mật khẩu đến hộp thư ${cleanEmail}. Bạn hãy kiểm tra hộp thư đến (hoặc hòm thư Spam) nhé!`);
    } catch (err: any) {
      console.error('Forgot password error:', err);
      let msg = 'Không thể gửi email khôi phục.';
      if (err.code === 'auth/user-not-found') {
        msg = 'Chưa tìm thấy tài khoản với Gmail này. Bạn có thể dùng nút "Đăng nhập tài khoản Google" phía dưới.';
      } else if (err.message) {
        msg = err.message;
      }
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-white select-none">
      {/* Fullscreen Top Navigation Bar */}
      <div className="shrink-0 flex items-center justify-between px-3 sm:px-6 pt-[calc(max(env(safe-area-inset-top,0px),12px)+0.5rem)] pb-3 border-b border-slate-200/80 bg-white sticky top-0 z-20 shadow-2xs">
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer active:scale-95 shadow-2xs"
            title="Quay lại"
          >
            <ArrowLeft className="w-4 h-4 text-slate-600" />
            <span>Quay lại</span>
          </button>
        ) : (
          <div className="w-16" />
        )}

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
            <Activity className="w-4 h-4" />
          </div>
          <span className="font-serif italic text-base sm:text-lg text-slate-900 font-light">Bác sĩ Tâm An</span>
        </div>

        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer active:scale-95 shadow-2xs"
            title="Đóng (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <div className="w-8" />
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 my-auto bg-white">
        <div className="w-full max-w-sm sm:max-w-md mx-auto p-5 sm:p-7 bg-white border border-slate-200/90 rounded-3xl shadow-lg space-y-5">
          {/* Visual Header Branding */}
          <div className="text-center space-y-1.5">
            <div className="w-13 h-13 bg-teal-50 border border-teal-200 text-teal-600 mx-auto rounded-2xl flex items-center justify-center shadow-sm">
              <Activity className="w-6.5 h-6.5" />
            </div>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl italic font-light text-slate-900">Bác sĩ Tâm An</h1>
            </div>
          </div>

          {/* Embedded WebView / In-App Browser Notice (Zalo / Facebook / APK WebView) */}
          {isEmbeddedBrowser && (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-amber-950 text-xs space-y-2.5">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="leading-relaxed text-[11.5px]">
                  Google chặn đăng nhập khi mở bên trong{' '}
                  <strong>{isAndroidWebView ? 'WebView ứng dụng' : 'Zalo / Facebook / TikTok'}</strong>. Hãy mở ứng dụng bằng trình duyệt{' '}
                  <strong>Chrome</strong> hoặc <strong>Samsung Internet</strong> để đăng nhập Gmail ngay.
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {isAndroid && (
                  <a
                    href={externalBrowserHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-[11px] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Mở bằng Chrome / Trình duyệt</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleCopyAppLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-amber-300 hover:bg-amber-100/60 text-amber-900 font-semibold text-[11px] transition-colors cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Đã sao chép liên kết' : 'Sao chép liên kết'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Mode Switch Tabs */}
          <div className="flex bg-slate-100 border border-slate-200/80 p-1 rounded-2xl shadow-2xs">
            <button
              type="button"
              onClick={() => {
                setMode('quick');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                mode === 'quick' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                mode === 'register' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tạo tài khoản
            </button>
          </div>

          {/* Notification Messages */}
          <AnimatePresence mode="wait">
            {errorMsg && (
              <motion.div
                key="err"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-xs flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600 mt-0.5" />
                <span className="font-medium leading-relaxed">{errorMsg}</span>
              </motion.div>
            )}

            {successMsg && (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600 mt-0.5" />
                <span className="font-medium leading-relaxed">{successMsg}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form Mode: Quick Gmail & Password */}
          {mode === 'quick' && (
            <form onSubmit={handleQuickSubmit} autoComplete="off" className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10.5px] font-bold text-slate-700 uppercase tracking-wider block">
                  Tài khoản
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 absolute left-3.5 text-slate-400" />
                  <input
                    type="email"
                    name="tam_an_account"
                    autoComplete="off"
                    required
                    placeholder="ví dụ: nguyenvana@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-xs sm:text-sm font-medium transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-[10.5px] font-bold text-slate-700 uppercase tracking-wider block">
                    Mật khẩu
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      setErrorMsg(null);
                      setSuccessMsg(null);
                    }}
                    className="text-[10.5px] text-teal-700 hover:text-teal-800 font-semibold cursor-pointer"
                  >
                    Quên mật khẩu?
                  </button>
                </div>
                <div className="relative flex items-center">
                  <Lock className="w-4 h-4 absolute left-3.5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Nhập mật khẩu (nếu đã đặt mật khẩu riêng)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-10 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-xs sm:text-sm font-medium transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
                    title={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    <span>Đăng nhập</span>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Form Mode: Detailed Registration */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10.5px] font-bold text-slate-700 uppercase tracking-wider block">
                  Họ và tên của bạn
                </label>
                <div className="relative flex items-center">
                  <User className="w-4 h-4 absolute left-3.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Nguyễn Văn A"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-xs sm:text-sm font-medium transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10.5px] font-bold text-slate-700 uppercase tracking-wider block">
                  Địa chỉ Gmail
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 absolute left-3.5 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="nguyenvana@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-xs sm:text-sm font-medium transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10.5px] font-bold text-slate-700 uppercase tracking-wider block">
                  Mật khẩu mới
                </label>
                <div className="relative flex items-center">
                  <Lock className="w-4 h-4 absolute left-3.5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Tối thiểu 6 ký tự"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-10 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-xs sm:text-sm font-medium transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50 mt-1"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                ) : (
                  <span>Đăng ký</span>
                )}
              </button>
            </form>
          )}

          {/* Form Mode: Forgot Password */}
          {mode === 'forgot' && (
            <form onSubmit={handleForgotPassword} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10.5px] font-bold text-slate-700 uppercase tracking-wider block">
                  Nhập Gmail cần lấy lại mật khẩu
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 absolute left-3.5 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="nguyenvana@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-xs sm:text-sm font-medium transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                ) : (
                  <span>Gửi liên kết khôi phục</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('quick');
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 text-center cursor-pointer"
              >
                Quay lại màn hình Đăng nhập
              </button>
            </form>
          )}

          {/* Alternative Provider Divider */}
          <div className="flex items-center pt-1">
            <div className="flex-1 border-t border-slate-200"></div>
            <span className="px-3 text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
              Hoặc với Google
            </span>
            <div className="flex-1 border-t border-slate-200"></div>
          </div>

          {/* Google Sign-In Button */}
          <div className="space-y-2.5">
            {loadingGoogle ? (
              <div className="w-full h-11 flex items-center justify-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                <Loader2 className="w-4 h-4 animate-spin text-[#4285f4]" />
                <span className="text-xs text-[#3c4043] font-medium">
                  {googleStatusText || 'Đang xác thực Google...'}
                </span>
              </div>
            ) : (
              <button
                type="button"
                disabled={loading || loadingGoogle}
                onClick={handleGooglePopupSignIn}
                className="w-full h-11 flex items-center justify-center gap-3 bg-white border border-[#dadce0] hover:border-[#bdc1c6] hover:bg-[#f8fafd] active:bg-[#f1f3f4] text-[#3c4043] text-xs sm:text-sm font-semibold rounded-xl shadow-2xs hover:shadow-xs transition-all cursor-pointer active:scale-[0.99] disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[#4285f4]/30"
                aria-label="Đăng nhập tài khoản Google"
              >
                <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span className="tracking-normal font-medium">Đăng nhập tài khoản Google</span>
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="pb-4" />
    </div>
  );
}
