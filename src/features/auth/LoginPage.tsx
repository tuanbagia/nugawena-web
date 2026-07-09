import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

import { useAuthStore } from '@/lib/auth/authStore';
import { tokenStorage } from '@/lib/auth/tokenStorage';
import { loginApi, getMeApi } from './api/authApi';
import { loginSchema } from './schemas/loginSchema';
import type { LoginFormData } from './schemas/loginSchema';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { setSession } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      tenantCode: 'NUGAWENA_DEV',
      identifier: '',
      password: '',
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      const loginData = await loginApi(data);
      tokenStorage.setAccessToken(loginData.accessToken);
      tokenStorage.setRefreshToken(loginData.refreshToken);
      const user = await getMeApi();
      return { loginData, user };
    },
    onSuccess: ({ loginData, user }) => {
      setSession(loginData.accessToken, loginData.refreshToken, user);
      navigate('/app/dashboard', { replace: true });
    },
    onError: (error: any) => {
      tokenStorage.clearTokens();
      const backendMessage = error?.response?.data?.message;
      setErrorMsg(backendMessage || 'Login failed. Please check your tenant, username/email, and password.');
    },
  });

  const onSubmit = (data: LoginFormData) => {
    setErrorMsg('');
    loginMutation.mutate(data);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8 dark:bg-slate-950">
      <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-lg border border-slate-200 dark:border-slate-800 dark:bg-slate-900">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Nugawena HRIS</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Sign in to your account</p>
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2 rounded-md bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/50 dark:text-red-400">
            <AlertCircle className="h-4 w-4" />
            <p>{errorMsg}</p>
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="tenantCode">Tenant Code</Label>
            <Input
              id="tenantCode"
              placeholder="e.g. NUGAWENA_DEV"
              {...register('tenantCode')}
              disabled={loginMutation.isPending}
            />
            {errors.tenantCode && <p className="text-xs text-red-500">{errors.tenantCode.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="identifier">Username / Email</Label>
            <Input
              id="identifier"
              placeholder="admin@nugawena.dev"
              {...register('identifier')}
              disabled={loginMutation.isPending}
            />
            {errors.identifier && <p className="text-xs text-red-500">{errors.identifier.message}</p>}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link to="/forgot-password" className="text-xs text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                disabled={loginMutation.isPending}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
          </div>

          <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
            {loginMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
};
