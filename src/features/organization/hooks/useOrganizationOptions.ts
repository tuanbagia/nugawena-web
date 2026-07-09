import { useQuery } from '@tanstack/react-query';
import { organizationApi } from '../api/organizationApi';

export const ORGANIZATION_OPTIONS_KEY = ['organization', 'options', 'employee-form'];

export const useOrganizationOptions = (companyId?: string) => {
  return useQuery({
    queryKey: [...ORGANIZATION_OPTIONS_KEY, companyId ?? 'default'],
    queryFn: () => organizationApi.getEmployeeFormOptions(companyId),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
