import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import api from '../utils/api';
import { isStaffRole } from '../config/staffRoles';

const AuthContext = createContext(null);

// Session timeout: 30 minutes of inactivity
const SESSION_TIMEOUT = 30 * 60 * 1000;
// Warning before timeout: 2 minutes
const SESSION_WARNING = 2 * 60 * 1000;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTimeoutWarning, setShowTimeoutWarning] = useState(false);
  const userRef = useRef(user);

  // Keep ref in sync with state
  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('ilp_user');
    localStorage.removeItem('ilp_token');
    localStorage.removeItem('ilp_last_activity');
    localStorage.removeItem('ilp_csrf');
    setShowTimeoutWarning(false);
  }, []);

  const refreshUser = useCallback(async () => {
    if (!localStorage.getItem('ilp_token')) return false;
    try {
      const { data } = await api.get('/auth/me');
      setUser(data.user);
      localStorage.setItem('ilp_user', JSON.stringify(data.user));
      return true;
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        logout();
        return false;
      }
      console.error('Unable to refresh the authenticated user profile:', error);
      return false;
    }
  }, [logout]);

  // Check session validity
  const checkSession = useCallback(async () => {
    const storedUser = localStorage.getItem('ilp_user');
    const token = localStorage.getItem('ilp_token');
    const lastActivity = localStorage.getItem('ilp_last_activity');

    if (storedUser && token) {
      // Check if session expired
      if (lastActivity && Date.now() - parseInt(lastActivity) > SESSION_TIMEOUT) {
        logout();
        setLoading(false);
        return;
      }
      let cachedUser;
      try {
        cachedUser = JSON.parse(storedUser);
      } catch {
        logout();
        setLoading(false);
        return;
      }
      const refreshed = await refreshUser();
      if (!refreshed && localStorage.getItem('ilp_token')) setUser(cachedUser);
      setLoading(false);
      return;
    } else if (storedUser || token) {
      logout();
    }
    setLoading(false);
  }, [logout, refreshUser]);

  // Update last activity timestamp
  const updateActivity = useCallback(() => {
    if (userRef.current) {
      localStorage.setItem('ilp_last_activity', Date.now().toString());
    }
  }, []);

  useEffect(() => {
    void checkSession();

    // Track user activity for session timeout
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    const handleActivity = () => updateActivity();
    const handleFocus = () => {
      if (document.visibilityState === 'visible') {
        refreshUser();
      }
    };

    events.forEach((event) => window.addEventListener(event, handleActivity));
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleFocus);

    // Check session timeout every 30 seconds
    const interval = setInterval(() => {
      const lastActivity = localStorage.getItem('ilp_last_activity');
      if (lastActivity && userRef.current) {
        const timeSinceActivity = Date.now() - parseInt(lastActivity);
        if (timeSinceActivity > SESSION_TIMEOUT - SESSION_WARNING) {
          setShowTimeoutWarning(true);
        }
        if (timeSinceActivity > SESSION_TIMEOUT) {
          logout();
        }
      }
    }, 30000);

    return () => {
      events.forEach((event) => window.removeEventListener(event, handleActivity));
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleFocus);
      clearInterval(interval);
    };
  }, [checkSession, logout, refreshUser, updateActivity]);

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem('ilp_user', JSON.stringify(userData));
    localStorage.setItem('ilp_token', token);
    localStorage.setItem('ilp_last_activity', Date.now().toString());
    // Store CSRF token for form protection
    const csrfToken = generateCSRFToken();
    localStorage.setItem('ilp_csrf', csrfToken);
  };

  const updateUser = (updates) => {
    setUser((current) => {
      const nextUser = { ...current, ...updates };
      localStorage.setItem('ilp_user', JSON.stringify(nextUser));
      return nextUser;
    });
  };

  const extendSession = () => {
    updateActivity();
    setShowTimeoutWarning(false);
  };

  const isAuthenticated = !!user;
  const isAdmin = isStaffRole(user?.role);

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, isAuthenticated, isAdmin, loading, extendSession }}>
      {children}
      {showTimeoutWarning && <SessionWarningModal onExtend={extendSession} onLogout={logout} />}
    </AuthContext.Provider>
  );
}

// Session timeout warning modal
function SessionWarningModal({ onExtend, onLogout }) {
  return (
    <div className="fixed inset-0 bg-black/50 grid place-items-center z-[100] p-4">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
        <h3 className="text-lg font-bold text-[#172033] mb-2">Session Expiring Soon</h3>
        <p className="text-[#64748B] text-sm mb-5">
          Your session will expire in 2 minutes due to inactivity. Would you like to continue?
        </p>
        <div className="flex gap-3">
          <button onClick={onLogout} className="flex-1 rounded-lg border border-[#E2E8F0] py-2.5 text-[#172033] font-medium hover:bg-[#F5F7FB] transition-colors">
            Logout
          </button>
          <button onClick={onExtend} className="flex-1 rounded-lg bg-[#173A9B] py-2.5 text-white font-medium hover:bg-[#173A9B]/90 transition-colors">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

// CSRF token generator
function generateCSRFToken() {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
