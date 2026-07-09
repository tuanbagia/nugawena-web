import { create } from 'zustand';
import type { AuthUser } from '@/features/auth/types/authTypes';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
  permissions: string[];
  roleCodes: string[];
  isAuthenticated: boolean;
  isAuthChecking: boolean;
  
  // Actions
  setSession: (accessToken: string, refreshToken: string, user: AuthUser) => void;
  setUser: (user: AuthUser) => void;
  clearSession: () => void;
  setIsAuthChecking: (isChecking: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  user: null,
  permissions: [],
  roleCodes: [],
  isAuthenticated: false,
  isAuthChecking: true, // true by default until AuthBootstrap runs

  setSession: (accessToken, refreshToken, user) => {
    set({
      accessToken,
      refreshToken,
      user,
      permissions: user.permissions ?? [],
      roleCodes: user.roles ?? [],
      isAuthenticated: true,
      isAuthChecking: false,
    });
  },

  setUser: (user) => {
    set({
      user,
      permissions: user.permissions ?? [],
      roleCodes: user.roles ?? [],
      isAuthenticated: true,
    });
  },

  clearSession: () => {
    set({
      accessToken: null,
      refreshToken: null,
      user: null,
      permissions: [],
      roleCodes: [],
      isAuthenticated: false,
      isAuthChecking: false,
    });
  },

  setIsAuthChecking: (isChecking) => {
    set({ isAuthChecking: isChecking });
  }
}));
