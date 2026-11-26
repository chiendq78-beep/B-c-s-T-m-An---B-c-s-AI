import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  signInWithPopup, 
  signInWithRedirect,
  signInWithCredential,
  getRedirectResult,
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  is_active: boolean;
  role: 'admin' | 'user';
  createdAt: string;
}

export interface GoogleSignInOutcome {
  redirected: boolean;
  user: User | null;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: (forceRedirect?: boolean) => Promise<GoogleSignInOutcome>;
  signInWithGoogleIdToken: (idToken: string) => Promise<User>;
  signUpWithEmail: (email: string, password: string, fullName: string, role?: 'admin' | 'user') => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signInOrSignUpWithGmail: (email: string, password: string, fullName?: string) => Promise<{ isNewUser: boolean }>;
  sendPasswordReset: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = 'chiendq78@gmail.com';

function mapGoogleAuthError(err: any): Error {
  const code = err?.code || '';
  if (code === 'auth/popup-blocked') {
    const error = new Error(
      'Trình duyệt trên điện thoại đã chặn cửa sổ bật lên (Pop-up). Vui lòng cho phép Pop-up trong cài đặt trình duyệt rồi bấm "Đăng nhập tài khoản Google" lại nhé.'
    );
    (error as any).code = code;
    return error;
  }
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    const error = new Error('Cửa sổ đăng nhập Google đã đóng trước khi hoàn tất. Bạn có thể bấm để thử lại.');
    (error as any).code = code;
    return error;
  }
  if (code === 'auth/unauthorized-domain') {
    const error = new Error(
      'Tên miền hiện tại chưa được cấp phép trong Firebase Auth. Vui lòng mở ứng dụng trực tiếp bằng trình duyệt Chrome / Safari.'
    );
    (error as any).code = code;
    return error;
  }
  if (code === 'auth/network-request-failed') {
    const error = new Error('Không thể kết nối mạng tới máy chủ Google. Vui lòng kiểm tra Wi-Fi/4G và thử lại.');
    (error as any).code = code;
    return error;
  }
  if (code === 'auth/account-exists-with-different-credential') {
    const error = new Error('Email này đã được đăng ký bằng phương thức khác. Vui lòng đăng nhập bằng mật khẩu hoặc liên hệ hỗ trợ.');
    (error as any).code = code;
    return error;
  }
  return err instanceof Error ? err : new Error(String(err || 'Đăng nhập Google thất bại.'));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const clearAuthError = () => setAuthError(null);

  // Sync profile document in Firestore
  const syncProfile = async (currentUser: User): Promise<UserProfile> => {
    const isAdminEmail = (currentUser.email || '').toLowerCase() === ADMIN_EMAIL;
    const fallbackProfile: UserProfile = {
      id: currentUser.uid,
      email: currentUser.email || '',
      fullName: currentUser.displayName || (currentUser.email ? currentUser.email.split('@')[0] : 'Người dùng Tâm An'),
      is_active: true,
      role: isAdminEmail ? 'admin' : 'user',
      createdAt: new Date().toISOString(),
    };

    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const userDoc = await getDoc(userRef);

      if (userDoc.exists()) {
        const currentProfile = userDoc.data() as UserProfile;
        if (isAdminEmail && currentProfile.role !== 'admin') {
          const updatedProfile = { ...currentProfile, role: 'admin' as const };
          await setDoc(userRef, { role: 'admin' }, { merge: true });
          await setDoc(doc(db, 'admins', currentUser.uid), { promotedAt: new Date().toISOString() }, { merge: true }).catch(() => {});
          setProfile(updatedProfile);
          return updatedProfile;
        }
        setProfile(currentProfile);
        return currentProfile;
      }

      await setDoc(userRef, fallbackProfile);
      if (isAdminEmail) {
        await setDoc(doc(db, 'admins', currentUser.uid), { promotedAt: new Date().toISOString() }, { merge: true }).catch(() => {});
      }
      setProfile(fallbackProfile);
      return fallbackProfile;
    } catch (e) {
      console.warn('Error fetching/syncing user profile:', e);
      setProfile(fallbackProfile);
      return fallbackProfile;
    }
  };

  useEffect(() => {
    let isMounted = true;

    // Clean up any stale redirect flags from older builds
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('tam_an_google_redirecting');
        localStorage.removeItem('tam_an_google_redirecting_ts');
        sessionStorage.removeItem('tam_an_google_redirecting');
        sessionStorage.removeItem('tam_an_google_redirecting_ts');
      } catch {
        // Ignore storage access restrictions
      }
    }

    // 1. Register auth state listener immediately (synchronously)
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!isMounted) return;

      if (currentUser) {
        setUser(currentUser);
        if (currentUser.isAnonymous) {
          setProfile({
            id: currentUser.uid,
            email: '',
            fullName: 'Người dùng',
            is_active: true,
            role: 'user',
            createdAt: new Date().toISOString(),
          });
          setLoading(false);
          return;
        }

        await syncProfile(currentUser);
        if (isMounted) setLoading(false);
      } else {
        // Auto-authenticate anonymously in background for guest browsing
        try {
          const anonCred = await signInAnonymously(auth);
          if (isMounted) {
            setUser(anonCred.user);
            setProfile({
              id: anonCred.user.uid,
              email: '',
              fullName: 'Người dùng',
              is_active: true,
              role: 'user',
              createdAt: new Date().toISOString(),
            });
            setLoading(false);
          }
        } catch (e) {
          console.warn('Auto anonymous login fallback:', e);
          if (isMounted) {
            setUser(null);
            setProfile({
              id: 'guest_local',
              email: '',
              fullName: 'Người dùng',
              is_active: true,
              role: 'user',
              createdAt: new Date().toISOString(),
            });
            setLoading(false);
          }
        }
      }
    });

    // 2. Check if returning from an explicit redirect attempt and surface any error
    getRedirectResult(auth)
      .then(async (redirectResult) => {
        if (redirectResult?.user && isMounted) {
          setAuthError(null);
          setUser(redirectResult.user);
          await syncProfile(redirectResult.user);
          if (isMounted) setLoading(false);
        }
      })
      .catch((err: any) => {
        console.warn('Google getRedirectResult error:', err);
        if (isMounted) {
          const mapped = mapGoogleAuthError(err);
          setAuthError(mapped.message);
        }
      });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // Primary mobile-safe sign-in using Google Identity Services ID Token (FedCM / One Tap / GIS Button)
  const signInWithGoogleIdToken = async (idToken: string): Promise<User> => {
    setAuthError(null);
    try {
      const credential = GoogleAuthProvider.credential(idToken);
      const result = await signInWithCredential(auth, credential);
      setUser(result.user);
      await syncProfile(result.user);
      setLoading(false);
      return result.user;
    } catch (err: any) {
      console.error('Google signInWithCredential error:', err);
      const mapped = mapGoogleAuthError(err);
      setAuthError(mapped.message);
      throw mapped;
    }
  };

  // Standard Firebase Google sign-in (prefers signInWithPopup per Firebase cross-origin best practices)
  const signInWithGoogle = async (forceRedirect = false): Promise<GoogleSignInOutcome> => {
    setAuthError(null);
    const provider = new GoogleAuthProvider();
    provider.addScope('email');
    provider.addScope('profile');
    provider.setCustomParameters({
      prompt: 'select_account',
    });

    if (forceRedirect) {
      try {
        await signInWithRedirect(auth, provider);
        return { redirected: true, user: null };
      } catch (redirectError: any) {
        console.warn('Google signInWithRedirect error:', redirectError);
        const mapped = mapGoogleAuthError(redirectError);
        setAuthError(mapped.message);
        throw mapped;
      }
    }

    try {
      const result = await signInWithPopup(auth, provider);
      if (result?.user) {
        setUser(result.user);
        await syncProfile(result.user);
        setLoading(false);
        return { redirected: false, user: result.user };
      }
      return { redirected: false, user: null };
    } catch (popupError: any) {
      console.warn('Google signInWithPopup error:', popupError);
      const mapped = mapGoogleAuthError(popupError);
      setAuthError(mapped.message);
      throw mapped;
    }
  };

  const signUpWithEmail = async (email: string, password: string, fullName: string, role: 'admin' | 'user' = 'user') => {
    setLoading(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const u = credential.user;
      await updateProfile(u, { displayName: fullName });
      const newProfile: UserProfile = {
        id: u.uid,
        email: u.email || email.trim(),
        fullName: fullName,
        is_active: true,
        role: role,
        createdAt: new Date().toISOString(),
      };
      await setDoc(doc(db, 'users', u.uid), newProfile);
      if (role === 'admin') {
        await setDoc(doc(db, 'admins', u.uid), { promotedAt: new Date().toISOString() });
      }
      setUser(u);
      setProfile(newProfile);
    } catch (error) {
      console.error('Error signing up with email:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      setUser(cred.user);
      await syncProfile(cred.user);
    } catch (error) {
      console.error('Error signing in with email:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Smart dual-flow for any Gmail user: signs in or auto-creates account seamlessly
  const signInOrSignUpWithGmail = async (email: string, password: string, fullName?: string): Promise<{ isNewUser: boolean }> => {
    setLoading(true);
    const cleanEmail = email.trim();
    const defaultName = fullName?.trim() || cleanEmail.split('@')[0];

    try {
      const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
      setUser(cred.user);
      await syncProfile(cred.user);
      return { isNewUser: false };
    } catch (signInErr: any) {
      if (
        signInErr.code === 'auth/user-not-found' ||
        signInErr.code === 'auth/invalid-credential'
      ) {
        try {
          const createCred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
          const u = createCred.user;
          await updateProfile(u, { displayName: defaultName });
          const newProfile: UserProfile = {
            id: u.uid,
            email: cleanEmail,
            fullName: defaultName,
            is_active: true,
            role: cleanEmail.toLowerCase() === ADMIN_EMAIL ? 'admin' : 'user',
            createdAt: new Date().toISOString(),
          };
          await setDoc(doc(db, 'users', u.uid), newProfile);
          setUser(u);
          setProfile(newProfile);
          return { isNewUser: true };
        } catch (createErr: any) {
          if (createErr.code === 'auth/email-already-in-use') {
            const err = new Error('Mật khẩu không chính xác cho tài khoản Gmail này. Vui lòng thử lại hoặc bấm "Quên mật khẩu".');
            (err as any).code = 'auth/wrong-password';
            throw err;
          }
          throw createErr;
        }
      }
      throw signInErr;
    } finally {
      setLoading(false);
    }
  };

  const sendPasswordReset = async (email: string) => {
    if (!email || !email.includes('@')) {
      throw new Error('Vui lòng nhập địa chỉ email hợp lệ để nhận liên kết khôi phục.');
    }
    await sendPasswordResetEmail(auth, email.trim());
  };

  const logout = async () => {
    setLoading(true);
    try {
      try {
        localStorage.removeItem('tam_an_last_email');
      } catch {}
      // Also disable GIS auto-select so user can pick another Google account on next login
      if (typeof window !== 'undefined' && (window as any).google?.accounts?.id?.disableAutoSelect) {
        try {
          (window as any).google.accounts.id.disableAutoSelect();
        } catch {
          // Ignore GIS errors on sign out
        }
      }
      await signOut(auth);
      const cred = await signInAnonymously(auth);
      setUser(cred.user);
      setProfile({
        id: cred.user.uid,
        email: '',
        fullName: 'Người dùng',
        is_active: true,
        role: 'user',
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error logging out:', error);
      setUser(null);
      setProfile({
        id: 'guest_local',
        email: '',
        fullName: 'Người dùng',
        is_active: true,
        role: 'user',
        createdAt: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      loading,
      authError,
      clearAuthError,
      signInWithGoogle,
      signInWithGoogleIdToken,
      signUpWithEmail,
      signInWithEmail,
      signInOrSignUpWithGmail,
      sendPasswordReset,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
