import { useQuery } from '@tanstack/react-query';
import { getHrDashboard } from '../api/dashboardApi';

export function useHrDashboard() {
  return useQuery({
    queryKey: ['dashboard', 'hr'],
    queryFn: getHrDashboard,
  });
}