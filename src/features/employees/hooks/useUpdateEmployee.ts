import { useMutation, useQueryClient } from '@tanstack/react-query';
import { employeeApi } from '../api/employeeApi';
import { EMPLOYEES_KEY } from './useEmployees';
import { toast } from 'sonner';

interface UpdateProfilePayload {
  id: string;
  data: {
    fullName: string;
    preferredName?: string;
    gender: string;
    birthPlace?: string;
    birthDate?: string;
    personalEmail?: string;
    personalPhone?: string;
  };
}

interface UpdateEmploymentPayload {
  id: string;
  data: {
    joinDate: string;
    employmentStatus: string;
  };
}

export const useUpdateEmployeeProfile = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: UpdateProfilePayload) => employeeApi.updateEmployeeProfile(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: EMPLOYEES_KEY });
      queryClient.invalidateQueries({ queryKey: ['employee', variables.id] });
      toast.success('Employee profile updated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update employee profile');
    }
  });
};

export const useUpdateEmployeeEmployment = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: UpdateEmploymentPayload) => employeeApi.updateEmployeeEmployment(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: EMPLOYEES_KEY });
      queryClient.invalidateQueries({ queryKey: ['employee', variables.id] });
      toast.success('Employment details updated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update employment details');
    }
  });
};
