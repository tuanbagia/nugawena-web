import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationApi } from '../api/organizationApi';
import type { JobLevel } from '../types/organizationTypes';
import { toast } from 'sonner';

export const JOB_LEVELS_KEY = ['organization', 'job-levels'];

export const useJobLevels = () => {
  return useQuery({
    queryKey: JOB_LEVELS_KEY,
    queryFn: organizationApi.getJobLevels,
  });
};

export const useCreateJobLevel = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<JobLevel>) => organizationApi.createJobLevel(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: JOB_LEVELS_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Job Level created successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create job level');
    },
  });
};

export const useUpdateJobLevel = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<JobLevel> }) => organizationApi.updateJobLevel(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: JOB_LEVELS_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Job Level updated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update job level');
    },
  });
};

export const useDeactivateJobLevel = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deactivateJobLevel(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: JOB_LEVELS_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Job Level deactivated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to deactivate job level');
    },
  });
};
