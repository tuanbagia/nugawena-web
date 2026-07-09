import { useQuery } from '@tanstack/react-query';
import { employeeApi } from '../api/employeeApi';

export const EMPLOYEE_DETAIL_KEY = ['employee', 'detail'];

export const useEmployeeDetail = (id: string) => {
  return useQuery({
    queryKey: [...EMPLOYEE_DETAIL_KEY, id],
    queryFn: () => employeeApi.getEmployeeById(id),
    enabled: !!id,
  });
};
