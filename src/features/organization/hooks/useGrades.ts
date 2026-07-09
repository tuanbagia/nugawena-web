import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationApi } from '../api/organizationApi';
import type { Grade } from '../types/organizationTypes';
import { toast } from 'sonner';

export const GRADES_KEY = ['organization', 'grades'];

export const useGrades = () => {
  return useQuery({
    queryKey: GRADES_KEY,
    queryFn: organizationApi.getGrades,
  });
};

export const useCreateGrade = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Grade>) => organizationApi.createGrade(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GRADES_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Grade created successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create grade');
    },
  });
};

export const useUpdateGrade = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Grade> }) => organizationApi.updateGrade(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GRADES_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Grade updated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update grade');
    },
  });
};

export const useDeactivateGrade = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deactivateGrade(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GRADES_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Grade deactivated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to deactivate grade');
    },
  });
};
