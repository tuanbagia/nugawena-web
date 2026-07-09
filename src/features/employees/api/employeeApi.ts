import { apiClient, unwrapApiResponse } from '@/lib/api/apiClient';
import type { ApiResponse } from '@/lib/api/apiClient';
import type { CreateEmployeeRequest, EmployeeDetail, EmployeeListResponse } from '../types/employeeTypes';

export const employeeApi = {
  getEmployees: async (params?: any) => {
    const response = await apiClient.get<ApiResponse<EmployeeListResponse>>('/employees', { params });
    return unwrapApiResponse(response);
  },

  getEmployeeById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<any>>(`/employees/${id}`);
    const data = unwrapApiResponse(response);
    
    // Map backend nested DTO to frontend flat EmployeeDetail interface
    return {
      id: data.id,
      employeeNumber: data.employment?.employeeNumber || '',
      personId: data.person?.id || '',
      fullName: data.person?.fullName || '',
      preferredName: data.person?.preferredName || null,
      gender: data.person?.gender || '',
      birthPlace: data.person?.birthPlace || null,
      birthDate: data.person?.birthDate || null,
      joinDate: data.employment?.joinDate || '',
      employmentStatus: data.employment?.employmentStatus || '',
      email: data.person?.personalEmail || null,
      phoneNumber: data.person?.personalPhone || null,
      status: data.employment?.employeeStatus || '',
      
      assignmentId: data.currentAssignment?.id || null,
      companyId: data.currentAssignment?.companyId || null,
      companyName: data.currentAssignment?.companyName || null,
      branchId: data.currentAssignment?.branchId || null,
      branchName: data.currentAssignment?.branchName || null,
      orgUnitId: data.currentAssignment?.orgUnitId || null,
      orgUnitName: data.currentAssignment?.orgUnitName || null,
      positionId: data.currentAssignment?.positionId || null,
      positionName: data.currentAssignment?.positionName || null,
      jobLevelId: data.currentAssignment?.jobLevelId || null,
      jobLevelName: data.currentAssignment?.jobLevelName || null,
      gradeId: data.currentAssignment?.gradeId || null,
      gradeName: data.currentAssignment?.gradeName || null,
      superiorEmployeeId: data.currentAssignment?.superiorEmployeeId || null,
      superiorEmployeeName: data.currentAssignment?.superiorName || null,
    } as EmployeeDetail;
  },

  createEmployee: async (data: CreateEmployeeRequest) => {
    const payload = {
      person: {
        fullName: data.fullName,
        preferredName: data.preferredName,
        gender: data.gender,
        birthPlace: data.birthPlace,
        birthDate: data.birthDate || null,
        personalEmail: data.email,
        personalPhone: data.phoneNumber,
      },
      employment: {
        companyId: data.companyId,
        joinDate: data.joinDate,
        employmentStatus: data.employmentStatus,
      },
      assignment: {
        branchId: data.branchId || null,
        orgUnitId: data.orgUnitId || null,
        positionId: data.positionId || null,
        jobLevelId: data.jobLevelId || null,
        gradeId: data.gradeId || null,
        superiorEmployeeId: data.superiorEmployeeId || null,
        effectiveStartDate: data.effectiveStartDate,
      }
    };

    const response = await apiClient.post<ApiResponse<{ id: string }>>('/employees', payload);
    return unwrapApiResponse(response);
  },

  updateEmployeeProfile: async (id: string, data: any) => {
    const response = await apiClient.put<ApiResponse<void>>(`/employees/${id}/profile`, data);
    return unwrapApiResponse(response);
  },

  updateEmployeeEmployment: async (id: string, data: any) => {
    const response = await apiClient.put<ApiResponse<void>>(`/employees/${id}/employment`, data);
    return unwrapApiResponse(response);
  },

  deactivateEmployee: async (id: string) => {
    const response = await apiClient.post<ApiResponse<void>>(`/employees/${id}/deactivate`);
    return unwrapApiResponse(response);
  },
};
