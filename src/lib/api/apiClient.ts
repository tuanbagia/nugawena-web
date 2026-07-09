import axios from 'axios';
import type { AxiosError, AxiosResponse } from 'axios';
import { tokenStorage } from '../auth/tokenStorage';
import { emitUnauthorized } from '../auth/authEvents';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach token
apiClient.interceptors.request.use(
  (config) => {
    const token = tokenStorage.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle 401
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Clear token and emit event
      tokenStorage.clearTokens();
      emitUnauthorized();
    }
    return Promise.reject(error);
  }
);

// Backend response shape
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  errors: Record<string, string[]> | null;
}

// Unwrap helper
export const unwrapApiResponse = <T>(response: AxiosResponse<ApiResponse<T>>): T => {
  if (!response.data.success) {
    throw new Error(response.data.message || 'API Error');
  }
  return response.data.data;
};
