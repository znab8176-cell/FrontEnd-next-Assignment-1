'use client'

import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000';

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        return JSON.parse(localStorage.getItem('currentUser')) || null;
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('currentUser');
      }
    }
  }, [currentUser]);

  // On load, if token exists try to validate and fetch current user
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    (async () => {
      const token = localStorage.getItem('token');
      if (token && !currentUser) {
        try {
          const res = await fetch(`${API_BASE}/api/users/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            const data = await res.json();
            setCurrentUser(data.user);
          } else {
            localStorage.removeItem('token');
            setCurrentUser(null);
          }
        } catch (err) {
          localStorage.removeItem('token');
          setCurrentUser(null);
        }
      }
    })();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await fetch(`${API_BASE}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.message && data.message.includes('Invalid')) return { success: false, reason: 'invalid-credentials', message: data.message };
        return { success: false, reason: 'no-account', message: data.message };
      }
      // store token and user
      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      setCurrentUser(data.user);
      return { success: true };
    } catch (error) {
      return { success: false, reason: 'network', message: error.message };
    }
  };

  const register = async (name, email, password) => {
    try {
      const res = await fetch(`${API_BASE}/api/users/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, reason: 'already-exists', message: data.message };
      }
      // Registration successful
      return { success: true };
    } catch (error) {
      return { success: false, reason: 'network', message: error.message };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  };

  const value = { currentUser, login, register, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;

