import { apiClient, unwrapApiResponse } from '@/lib/api/apiClient';
import type { ApiResponse } from '@/lib/api/apiClient';
import type {
  EmployeeDashboardDto,
  ManagerDashboardDto,
  HrDashboardDto,
} from '../types/dashboardTypes';

export async function getEmployeeDashboard(): Promise<EmployeeDashboardDto> {
  const response = await apiClient.get<ApiResponse<EmployeeDashboardDto>>('/dashboards/employee');
  return unwrapApiResponse(response);
}

export async function getManagerDashboard(): Promise<ManagerDashboardDto> {
  const response = await apiClient.get<ApiResponse<ManagerDashboardDto>>('/dashboards/manager');
  return unwrapApiResponse(response);
}

export async function getHrDashboard(): Promise<HrDashboardDto> {
  const response = await apiClient.get<ApiResponse<HrDashboardDto>>('/dashboards/hr');
  return unwrapApiResponse(response);
}