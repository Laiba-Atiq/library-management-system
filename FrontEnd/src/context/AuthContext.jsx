import { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';

// Create the context
const AuthContext = createContext(null);

// ─────────────────────────────────────────
// AuthProvider
// Wrap your entire App with this so every
// component can access login state
// ─────────────────────────────────────────
export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);   // { userID, firstName, lastName, email, role }
  const [token, setToken]     = useState(null);
  const [loading, setLoading] = useState(true);   // true while checking localStorage on startup

  // On app startup — check if user was already logged in
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser  = localStorage.getItem('user');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false); // done checking
  }, []);

  // ─────────────────────────────────────────
  // login()
  // Called after successful POST /api/auth/login
  // Saves token + user to state AND localStorage
  // ─────────────────────────────────────────
  const login = (tokenValue, userData) => {
    setToken(tokenValue);
    setUser(userData);
    localStorage.setItem('token', tokenValue);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // ─────────────────────────────────────────
  // logout()
  // Clears everything — state + localStorage
  // ─────────────────────────────────────────
  const logout = async () => {
    try {
      await API.post('/auth/logout');
    } catch (err) {
      // Even if logout API fails, clear frontend state
    }
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Convenience helpers
  const isLoggedIn = !!token;
  const isAdmin    = user?.role === 'Admin';
  const isMember   = user?.role === 'Member';

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      login,
      logout,
      isLoggedIn,
      isAdmin,
      isMember,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// ─────────────────────────────────────────
// useAuth()
// Custom hook — use this in any component
// Example: const { user, isAdmin } = useAuth();
// ─────────────────────────────────────────
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return context;
};

export default AuthContext;
