import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/lib/auth/authStore';
import { LoadingState } from './LoadingState';

export const GuestRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isAuthChecking } = useAuthStore();

  if (isAuthChecking) {
    return <LoadingState message="Verifying session..." />
  }

  if (isAuthenticated) {
    return <Navigate to="/app/dashboard" replace />
  }

  return <>{children}</>
};

