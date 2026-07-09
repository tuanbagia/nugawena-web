import { apiClient, unwrapApiResponse } from '@/lib/api/apiClient';
import type { AuthUser, LoginResponse } from '../types/authTypes';
import type { LoginFormData } from '../schemas/loginSchema';
import type { ApiResponse } from '@/lib/api/apiClient';
import { tokenStorage } from '@/lib/auth/tokenStorage';

export async function loginApi(payload: LoginFormData): Promise<LoginResponse> {
  const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/login', payload);
  return unwrapApiResponse(response);
}

export async function getMeApi(): Promise<AuthUser> {
  const response = await apiClient.get<ApiResponse<any>>('/auth/me');
  const data = unwrapApiResponse(response);
  return {
    id: data.userId || data.id,
    tenantId: data.tenantId,
    employeeId: data.employeeId,
    displayName: data.displayName,
    email: data.email,
    roles: data.roleCodes || data.roles || [],
    permissions: data.permissions || [],
  };
}

export async function logoutApi(): Promise<void> {
  const refreshToken = tokenStorage.getRefreshToken() || '';
  await apiClient.post('/auth/logout', { refreshToken });
}
