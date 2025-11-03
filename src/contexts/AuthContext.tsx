import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginCredentials, AuthResponse } from '@/types';
import apiService from '@/api/apiService';
import { getStoredUser, setStoredUser, removeStoredToken, getStoredToken } from '@/utils/helpers';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<AuthResponse>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const token = getStoredToken();
      const storedUser = getStoredUser();

      if (token && storedUser) {
        // Try to verify token - if it fails, user will be logged out
        const isValid = await apiService.verifyToken();
        if (isValid) {
          setUser(storedUser);
        } else {
          removeStoredToken();
          setUser(null);
        }
      }
    } catch (error) {
      console.error('Auth check error:', error);
      removeStoredToken();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Add a small delay to prevent flash
    const timer = setTimeout(() => {
      checkAuth();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      const response = await apiService.login(credentials);
      
      if (response.success && response.user) {
        setUser(response.user);
        setStoredUser(response.user);
      }
      
      return response;
    } catch (error: any) {
      console.error('Login context error:', error);
      return {
        success: false,
        message: error.message || 'Login failed',
      };
    }
  };

  const logout = async () => {
    try {
      await apiService.logout();
    } catch (error) {
      console.error('Logout context error:', error);
    } finally {
      setUser(null);
      removeStoredToken();
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
