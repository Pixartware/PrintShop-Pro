import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserRole } from '../types';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

const ADMIN_TOKEN_KEY = 'printshop_admin_token';
const ADMIN_USER_KEY = 'printshop_auth';

export function getStoredAdminToken(): string | null {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export async function adminFetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
  const token = getStoredAdminToken();
  const headers = new Headers(init.headers || {});
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  const res = await fetch(input, { ...init, headers });
  if (res.status === 401) {
    try {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      sessionStorage.removeItem(ADMIN_USER_KEY);
    } catch {}
    window.dispatchEvent(new Event('printshop_admin_unauthorized'));
  }
  return res;
}

interface AuthContextType {
  user: User | null;
  role: UserRole;
  adminToken: string | null;
  isAuthenticated: boolean;
  checkingSession: boolean;
  loginWithPassword: (password: string, email?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = sessionStorage.getItem(ADMIN_USER_KEY);
      const tok = sessionStorage.getItem(ADMIN_TOKEN_KEY);
      return saved && tok ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [adminToken, setAdminToken] = useState<string | null>(() => getStoredAdminToken());
  const [checkingSession, setCheckingSession] = useState<boolean>(!!getStoredAdminToken());

  const logout = () => {
    setUser(null);
    setAdminToken(null);
    try {
      sessionStorage.removeItem(ADMIN_USER_KEY);
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      localStorage.removeItem(ADMIN_USER_KEY);
    } catch {}
  };

  useEffect(() => {
    // Clear legacy unauthenticated localStorage key from older builds
    try {
      localStorage.removeItem(ADMIN_USER_KEY);
    } catch {}

    const handleUnauthorized = () => logout();
    window.addEventListener('printshop_admin_unauthorized', handleUnauthorized);

    if (adminToken) {
      fetch('/api/admin/session', {
        headers: { Authorization: `Bearer ${adminToken}` }
      })
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          if (d?.success && d.user) {
            setUser(d.user);
            try {
              sessionStorage.setItem(ADMIN_USER_KEY, JSON.stringify(d.user));
            } catch {}
          } else {
            logout();
          }
        })
        .catch(() => logout())
        .finally(() => setCheckingSession(false));
    } else {
      setCheckingSession(false);
    }

    return () => window.removeEventListener('printshop_admin_unauthorized', handleUnauthorized);
  }, []);

  const loginWithPassword = async (password: string, email = 'admin@printshoppro.in') => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, email })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success && data.token && data.user) {
        setUser(data.user);
        setAdminToken(data.token);
        try {
          sessionStorage.setItem(ADMIN_TOKEN_KEY, data.token);
          sessionStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.user));
        } catch {}
        return { success: true };
      }
      return { success: false, error: data.error || 'Invalid studio password.' };
    } catch {
      return { success: false, error: 'Cannot reach authentication server.' };
    }
  };

  const role: UserRole = user ? user.role : 'Customer';

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        adminToken,
        isAuthenticated: Boolean(user && adminToken && user.role !== 'Customer'),
        checkingSession,
        loginWithPassword,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
