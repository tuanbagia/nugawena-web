import { useQuery } from '@tanstack/react-query';
import { getManagerDashboard } from '../api/dashboardApi';

export function useManagerDashboard() {
  return useQuery({
    queryKey: ['dashboard', 'manager'],
    queryFn: getManagerDashboard,
  });
}