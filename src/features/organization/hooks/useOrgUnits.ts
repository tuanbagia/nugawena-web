import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationApi } from '../api/organizationApi';
import type { OrgUnit } from '../types/organizationTypes';
import { toast } from 'sonner';

export const ORG_UNITS_KEY = ['organization', 'org-units'];

export const useOrgUnits = () => {
  return useQuery({
    queryKey: ORG_UNITS_KEY,
    queryFn: organizationApi.getOrgUnits,
  });
};

export const useCreateOrgUnit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<OrgUnit>) => organizationApi.createOrgUnit(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORG_UNITS_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Org Unit created successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create org unit');
    },
  });
};

export const useUpdateOrgUnit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<OrgUnit> }) => organizationApi.updateOrgUnit(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORG_UNITS_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Org Unit updated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update org unit');
    },
  });
};

export const useDeactivateOrgUnit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => organizationApi.deactivateOrgUnit(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORG_UNITS_KEY });
      queryClient.invalidateQueries({ queryKey: ['organization', 'options'] });
      toast.success('Org Unit deactivated successfully');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to deactivate org unit');
    },
  });
};
