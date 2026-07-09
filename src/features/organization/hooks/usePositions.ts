import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationApi } from '../api/organizationApi';
import type { Position } from '../types/organizationTypes';
import { toast } from 'sonner';

export const POSITIONS_KEY = ['organization', 'positions'];

export const usePositions = () => {
  return useQuery({
    queryKey: POSITIONS_KEY,
    queryFn: organizationApi.getPositions,
  });
};

export const useCreatePosition = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Position>) => organizationApi.createPosition(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: POSITIONS_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Position created successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create position');
    },
  });
};

export const useUpdatePosition = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Position> }) => organizationApi.updatePosition(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: POSITIONS_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Position updated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update position');
    },
  });
};

export const useDeactivatePosition = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deactivatePosition(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: POSITIONS_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Position deactivated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to deactivate position');
    },
  });
};
