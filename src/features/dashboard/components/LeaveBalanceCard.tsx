import React from 'react';
import { CalendarOff } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import type { EmployeeDashboardDto } from '../types/dashboardTypes';

type LeaveBalanceCardProps = {
  data: EmployeeDashboardDto['leaveBalance'];
};

export const LeaveBalanceCard: React.FC<LeaveBalanceCardProps> = ({ data }) => {
  const entitled = data?.annualLeaveEntitled ?? 0;
  const used = data?.annualLeaveUsed ?? 0;
  const remaining = data?.annualLeaveRemaining ?? 0;
  
  const percentage = entitled > 0 ? (used / entitled) * 100 : 0;

  return (
    <DashboardCard title="Leave Balance" icon={<CalendarOff className="h-5 w-5" />}>
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">Remaining</span>
          <span className="text-2xl font-bold text-slate-900 dark:text-slate-50">{remaining}</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{used} Used</span>
            <span>{entitled} Entitled</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div 
              className="h-full bg-blue-500" 
              style={{ width: `${Math.min(percentage, 100)}%` }} 
            />
          </div>
        </div>
      </div>
    </DashboardCard>
  );
};