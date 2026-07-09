import React from 'react';
import { CheckSquare } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import type { ManagerDashboardDto } from '../types/dashboardTypes';

type PendingApprovalsCardProps = {
  data: ManagerDashboardDto['approvalSummary'];
};

export const PendingApprovalsCard: React.FC<PendingApprovalsCardProps> = ({ data }) => {
  return (
    <DashboardCard title="Pending Approvals" icon={<CheckSquare className="h-5 w-5" />}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Pending</span>
          <span className="text-sm font-bold text-amber-600 dark:text-amber-400">{data?.pendingApprovals ?? 0}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">Leave</span>
          <span className="text-sm font-medium">{data?.pendingLeaveApprovals ?? 0}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">Attendance Adj.</span>
          <span className="text-sm font-medium">{data?.pendingAttendanceAdjustmentApprovals ?? 0}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">Overtime</span>
          <span className="text-sm font-medium">{data?.pendingOvertimeApprovals ?? 0}</span>
        </div>
      </div>
    </DashboardCard>
  );
};