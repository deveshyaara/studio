'use client';

import { mockUsers } from '@/lib/mock-data';
import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

export type UserRole = 'student' | 'teacher';
export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('learnsphere-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error('Failed to parse user from localStorage', e);
      localStorage.removeItem('learnsphere-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((email: string, role: UserRole) => {
    const foundUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('learnsphere-user', JSON.stringify(foundUser));
    } else {
      // For prototype purposes, create a new user if not found
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: email.split('@')[0],
        email,
        role,
        avatar: '/user-avatar-placeholder.png',
      };
      setUser(newUser);
      localStorage.setItem('learnsphere-user', JSON.stringify(newUser));
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('learnsphere-user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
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
