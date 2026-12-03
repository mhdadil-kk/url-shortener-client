import React, { useState, useEffect } from 'react';
import { authService } from '../di/container';
import type { RegisterResult, User } from '../types/auth.types';
import { AuthContext } from './authContextObject';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    const restore = async () => {
      try {
        const restoredUser = await authService.restoreSession();
        if (active) {
          setUser(restoredUser);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    void restore();
    return () => {
      active = false;
    };
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    const loggedInUser = await authService.login(email, password);
    setUser(loggedInUser);
  };

  const register = async (email: string, password: string): Promise<RegisterResult> => {
    return authService.register(email, password);
  };

  const verifyOtp = async (email: string, otp: string): Promise<void> => {
    const verifiedUser = await authService.verifyOtp(email, otp);
    setUser(verifiedUser);
  };

  const resendOtp = async (email: string): Promise<string> => {
    return authService.resendOtp(email);
  };

  const logout = async (): Promise<void> => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        register,
        verifyOtp,
        resendOtp,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
