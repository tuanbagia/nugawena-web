import React from 'react';
import { FileText } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import type { EmployeeDashboardDto } from '../types/dashboardTypes';

type PendingRequestsCardProps = {
  data: EmployeeDashboardDto['requestSummary'];
};

export const PendingRequestsCard: React.FC<PendingRequestsCardProps> = ({ data }) => {
  return (
    <DashboardCard title="My Pending Requests" icon={<FileText className="h-5 w-5" />}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Leave</span>
          <span className="text-sm font-medium">{data?.pendingLeaveRequests ?? 0}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">Attendance Adj.</span>
          <span className="text-sm font-medium">{data?.pendingAttendanceAdjustments ?? 0}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">Overtime</span>
          <span className="text-sm font-medium">{data?.pendingOvertimeRequests ?? 0}</span>
        </div>
      </div>
    </DashboardCard>
  );
};