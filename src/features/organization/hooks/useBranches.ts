import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationApi } from '../api/organizationApi';
import type { Branch } from '../types/organizationTypes';
import { toast } from 'sonner';

export const BRANCHES_KEY = ['organization', 'branches'];

export const useBranches = () => {
  return useQuery({
    queryKey: BRANCHES_KEY,
    queryFn: organizationApi.getBranches,
  });
};

export const useCreateBranch = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Branch>) => organizationApi.createBranch(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BRANCHES_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Branch created successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create branch');
    },
  });
};

export const useUpdateBranch = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Branch> }) => organizationApi.updateBranch(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BRANCHES_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Branch updated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update branch');
    },
  });
};

export const useDeactivateBranch = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deactivateBranch(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BRANCHES_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Branch deactivated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to deactivate branch');
    },
  });
};
