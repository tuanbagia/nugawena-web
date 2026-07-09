import { apiClient, unwrapApiResponse } from '@/lib/api/apiClient';
import type { ApiResponse } from '@/lib/api/apiClient';
import type { Branch, EmployeeFormOptions, Grade, JobLevel, OrgUnit, Position } from '../types/organizationTypes';

export const organizationApi = {
  getEmployeeFormOptions: async (companyId?: string) => {
    const params: any = {};
    if (companyId) params.companyId = companyId;
    
    const response = await apiClient.get<ApiResponse<any>>('/organization/options/employee-form', { params });
    const data = unwrapApiResponse(response);
    
    // Map backend `id`/`label` to frontend `value`/`label`
    const mapOption = (opt: any) => ({ value: opt.id, label: opt.label });
    
    return {
      companies: data.companies ? data.companies.map(mapOption) : [],
      branches: data.branches ? data.branches.map(mapOption) : [],
      orgUnits: data.orgUnits ? data.orgUnits.map(mapOption) : [],
      positions: data.positions ? data.positions.map(mapOption) : [],
      jobLevels: data.jobLevels ? data.jobLevels.map(mapOption) : [],
      grades: data.grades ? data.grades.map(mapOption) : [],
      superiors: data.superiors ? data.superiors.map(mapOption) : [],
    } as EmployeeFormOptions;
  },

  // Branches
  getBranches: async () => {
    const response = await apiClient.get<ApiResponse<Branch[]>>('/organization/branches');
    return unwrapApiResponse(response);
  },
  createBranch: async (data: Partial<Branch>) => {
    const response = await apiClient.post<ApiResponse<Branch>>('/organization/branches', data);
    return unwrapApiResponse(response);
  },
  updateBranch: async (id: string, data: Partial<Branch>) => {
    const response = await apiClient.put<ApiResponse<Branch>>(`/organization/branches/${id}`, data);
    return unwrapApiResponse(response);
  },
  deactivateBranch: async (id: string) => {
    const response = await apiClient.post<ApiResponse<void>>(`/organization/branches/${id}/deactivate`);
    return unwrapApiResponse(response);
  },

  // Org Units
  getOrgUnits: async () => {
    const response = await apiClient.get<ApiResponse<OrgUnit[]>>('/organization/org-units');
    return unwrapApiResponse(response);
  },
  createOrgUnit: async (data: Partial<OrgUnit>) => {
    const response = await apiClient.post<ApiResponse<OrgUnit>>('/organization/org-units', data);
    return unwrapApiResponse(response);
  },
  updateOrgUnit: async (id: string, data: Partial<OrgUnit>) => {
    const response = await apiClient.put<ApiResponse<OrgUnit>>(`/organization/org-units/${id}`, data);
    return unwrapApiResponse(response);
  },
  deactivateOrgUnit: async (id: string) => {
    const response = await apiClient.post<ApiResponse<void>>(`/organization/org-units/${id}/deactivate`);
    return unwrapApiResponse(response);
  },

  // Positions
  getPositions: async () => {
    const response = await apiClient.get<ApiResponse<Position[]>>('/organization/positions');
    return unwrapApiResponse(response);
  },
  createPosition: async (data: Partial<Position>) => {
    const response = await apiClient.post<ApiResponse<Position>>('/organization/positions', data);
    return unwrapApiResponse(response);
  },
  updatePosition: async (id: string, data: Partial<Position>) => {
    const response = await apiClient.put<ApiResponse<Position>>(`/organization/positions/${id}`, data);
    return unwrapApiResponse(response);
  },
  deactivatePosition: async (id: string) => {
    const response = await apiClient.post<ApiResponse<void>>(`/organization/positions/${id}/deactivate`);
    return unwrapApiResponse(response);
  },

  // Job Levels
  getJobLevels: async () => {
    const response = await apiClient.get<ApiResponse<JobLevel[]>>('/organization/job-levels');
    return unwrapApiResponse(response);
  },
  createJobLevel: async (data: Partial<JobLevel>) => {
    const response = await apiClient.post<ApiResponse<JobLevel>>('/organization/job-levels', data);
    return unwrapApiResponse(response);
  },
  updateJobLevel: async (id: string, data: Partial<JobLevel>) => {
    const response = await apiClient.put<ApiResponse<JobLevel>>(`/organization/job-levels/${id}`, data);
    return unwrapApiResponse(response);
  },
  deactivateJobLevel: async (id: string) => {
    const response = await apiClient.post<ApiResponse<void>>(`/organization/job-levels/${id}/deactivate`);
    return unwrapApiResponse(response);
  },

  // Grades
  getGrades: async () => {
    const response = await apiClient.get<ApiResponse<Grade[]>>('/organization/grades');
    return unwrapApiResponse(response);
  },
  createGrade: async (data: Partial<Grade>) => {
    const response = await apiClient.post<ApiResponse<Grade>>('/organization/grades', data);
    return unwrapApiResponse(response);
  },
  updateGrade: async (id: string, data: Partial<Grade>) => {
    const response = await apiClient.put<ApiResponse<Grade>>(`/organization/grades/${id}`, data);
    return unwrapApiResponse(response);
  },
  deactivateGrade: async (id: string) => {
    const response = await apiClient.post<ApiResponse<void>>(`/organization/grades/${id}/deactivate`);
    return unwrapApiResponse(response);
  },
};
