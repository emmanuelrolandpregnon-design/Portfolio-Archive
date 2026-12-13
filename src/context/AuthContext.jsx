import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, configured, googleProvider } from '../lib/firebase';
import { OWNER_EMAIL } from '../lib/constants';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(configured);

  useEffect(() => {
    if (!configured || !auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u && u.email === OWNER_EMAIL) setUser(u);
      else setUser(null);
      setLoading(false);
    });
    return unsub;
  }, []);

  const login = async () => {
    if (!configured || !auth || !googleProvider) throw new Error('Firebase not configured');
    const result = await signInWithPopup(auth, googleProvider);
    if (result.user.email !== OWNER_EMAIL) {
      await signOut(auth);
      throw new Error('This archive is restricted to the owner account.');
    }
    return result.user;
  };

  const logout = () => (auth ? signOut(auth) : Promise.resolve());

  const value = useMemo(
    () => ({ user, loading, configured, login, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
