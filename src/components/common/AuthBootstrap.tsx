import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/lib/auth/authStore';
import { tokenStorage } from '@/lib/auth/tokenStorage';
import { getMeApi } from '@/features/auth/api/authApi';
import { LoadingState } from './LoadingState';

export const AuthBootstrap: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { setSession, clearSession, setIsAuthChecking } = useAuthStore();
  const [bootstrapped, setBootstrapped] = useState(false);
  const initialized = React.useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const initAuth = async () => {
      const accessToken = tokenStorage.getAccessToken();
      const refreshToken = tokenStorage.getRefreshToken();
      
      if (!accessToken || !refreshToken) {
        clearSession();
        setBootstrapped(true);
        return;
      }

      setIsAuthChecking(true);
      try {
        const user = await getMeApi();
        setSession(accessToken, refreshToken, user);
      } catch (error) {
        clearSession();
        tokenStorage.clearTokens();
      } finally {
        setIsAuthChecking(false);
        setBootstrapped(true);
      }
    };

    initAuth();
  }, [clearSession, setIsAuthChecking, setSession]);

  if (!bootstrapped) {
    // Show full screen loader during initial bootstrapping
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-50 dark:bg-slate-950">
        <LoadingState message="Starting up..." />
      </div>
    );
  }

  return <>{children}</>;
};
