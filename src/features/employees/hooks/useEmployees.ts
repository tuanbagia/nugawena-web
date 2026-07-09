import { useQuery } from '@tanstack/react-query';
import { employeeApi } from '../api/employeeApi';

export const EMPLOYEES_KEY = ['employees'];

export const useEmployees = (params?: any) => {
  return useQuery({
    queryKey: [...EMPLOYEES_KEY, params],
    queryFn: () => employeeApi.getEmployees(params),
  });
};
