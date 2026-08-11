import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { setAuthToken } from '../services/apiClient';

import { UserRole, User } from '../types/auth';

interface AuthContextType {
  userRole: UserRole;
  authToken: string | null;
  user: User | null;
  login: (role: UserRole, token?: string, user?: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [authToken, setAuthTokenState] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // Sync token to API client
  useEffect(() => {
    setAuthToken(authToken);
  }, [authToken]);

  const login = (role: UserRole, token?: string, userData?: User) => {
    setUserRole(role);
    if (token) {
      setAuthTokenState(token);
    }
    if (userData) {
      setUser(userData);
    }
  };

  const logout = () => {
    setUserRole(null);
    setAuthTokenState(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ userRole, authToken, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
