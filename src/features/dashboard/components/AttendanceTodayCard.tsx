import React from 'react';
import { CalendarClock } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import { StatusBadge } from '@/components/common/StatusBadge';
import type { EmployeeDashboardDto } from '../types/dashboardTypes';

type AttendanceTodayCardProps = {
  data: EmployeeDashboardDto['todayAttendance'];
};

export const AttendanceTodayCard: React.FC<AttendanceTodayCardProps> = ({ data }) => {
  return (
    <DashboardCard title="Today Attendance" icon={<CalendarClock className="h-5 w-5" />}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Status</span>
          <StatusBadge status={data?.status || '-'} />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">Date</span>
          <span className="text-sm font-medium">{data?.attendanceDate || '-'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">Clock In</span>
          <span className="text-sm font-medium">{data?.clockInTime || '-'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">Clock Out</span>
          <span className="text-sm font-medium">{data?.clockOutTime || '-'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">Late</span>
          <span className="text-sm font-medium">{data?.lateMinutes ?? 0} mins</span>
        </div>
      </div>
    </DashboardCard>
  );
};