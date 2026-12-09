import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AuthAPI, setToken } from '../utils/api';
import { getCurrentUser, setSession, clearSession } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [toast, setToast] = useState({ message: '', type: '', visible: false });

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      const savedUser = getCurrentUser();
      let token = null;
      try {
        token = localStorage.getItem('routeopt_token');
      } catch {
        token = null;
      }

      if (!token) {
        if (active) {
          setUser(null);
          setAuthReady(true);
        }
        return;
      }

      try {
        const response = await AuthAPI.me();
        if (active) {
          const currentUser = response.user || savedUser;
          setUser(currentUser);
          if (currentUser) setSession(currentUser);
        }
      } catch {
        setToken(null);
        clearSession();
        if (active) setUser(null);
      } finally {
        if (active) setAuthReady(true);
      }
    }

    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const showToast = useCallback((message, type = '') => {
    setToast({ message, type, visible: true });
    window.setTimeout(() => setToast((current) => ({ ...current, visible: false })), 2500);
  }, []);

  const openAuth = useCallback((mode = 'login') => {
    setAuthMode(mode);
    setAuthOpen(true);
  }, []);

  const closeAuth = useCallback(() => setAuthOpen(false), []);

  const toggleAuthMode = useCallback(() => {
    setAuthMode((mode) => (mode === 'login' ? 'signup' : 'login'));
  }, []);

  const completeAuthentication = useCallback((response, welcomeMessage) => {
    setToken(response.token);
    setSession(response.user);
    setUser(response.user);
    closeAuth();
    showToast(welcomeMessage, 'success');
    return { ok: true };
  }, [closeAuth, showToast]);

  const login = useCallback(async (email, password) => {
    try {
      const response = await AuthAPI.login(email.trim().toLowerCase(), password);
      return completeAuthentication(response, `Welcome back, ${response.user.name}!`);
    } catch (error) {
      return { ok: false, error: error.message || 'Login failed.' };
    }
  }, [completeAuthentication]);

  const signup = useCallback(async (name, email, password) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanName) return { ok: false, error: 'Please enter your name.' };
    if (password.length < 4) return { ok: false, error: 'Password must be at least 4 characters.' };

    try {
      const response = await AuthAPI.register(cleanName, cleanEmail, password);
      return completeAuthentication(response, 'Account created. Welcome!');
    } catch (error) {
      return { ok: false, error: error.message || 'Sign up failed.' };
    }
  }, [completeAuthentication]);

  const logout = useCallback(() => {
    setToken(null);
    clearSession();
    setUser(null);
    showToast('Logged out');
  }, [showToast]);

  const value = {
    user,
    authReady,
    authOpen,
    authMode,
    openAuth,
    closeAuth,
    toggleAuthMode,
    login,
    signup,
    logout,
    showToast,
    toast,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
