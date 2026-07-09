import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Loader2, AlertCircle, Bell } from 'lucide-react';
import { useEmployeeDashboard } from '../hooks/useEmployeeDashboard';
import { SummaryMetricCard } from '../components/SummaryMetricCard';
import { AttendanceTodayCard } from '../components/AttendanceTodayCard';
import { LeaveBalanceCard } from '../components/LeaveBalanceCard';
import { PendingRequestsCard } from '../components/PendingRequestsCard';
import { DashboardCard } from '../components/DashboardCard';

export const EmployeeDashboardPage: React.FC = () => {
  const { data, isLoading, isError } = useEmployeeDashboard();

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center text-red-500">
        <AlertCircle className="mb-4 h-12 w-12" />
        <h3 className="text-lg font-semibold">Failed to load dashboard</h3>
        <p className="text-sm">Please try again later.</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center text-slate-500">
        <h3 className="text-lg font-semibold">No dashboard data</h3>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Dashboard" 
        description={`Welcome back, ${data.profileSummary.fullName}`} 
      />

      <div className="grid gap-6 md:grid-cols-2">
        <DashboardCard title="Profile Summary">
          <div className="space-y-2">
            <p className="text-sm"><span className="font-medium text-slate-500 dark:text-slate-400">Employee ID:</span> {data.profileSummary.employeeNumber}</p>
            <p className="text-sm"><span className="font-medium text-slate-500 dark:text-slate-400">Position:</span> {data.profileSummary.positionName || '-'}</p>
            <p className="text-sm"><span className="font-medium text-slate-500 dark:text-slate-400">Department:</span> {data.profileSummary.orgUnitName || '-'}</p>
            <p className="text-sm"><span className="font-medium text-slate-500 dark:text-slate-400">Branch:</span> {data.profileSummary.branchName || '-'}</p>
          </div>
        </DashboardCard>
        
        <SummaryMetricCard
          title="Unread Notifications"
          value={data.notificationSummary.unreadCount}
          icon={<Bell className="h-6 w-6" />}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <AttendanceTodayCard data={data.todayAttendance} />
        <LeaveBalanceCard data={data.leaveBalance} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <PendingRequestsCard data={data.requestSummary} />
        {data.approvalSummary.pendingApprovals > 0 && (
          <div className="lg:col-span-2">
            <DashboardCard title="My Approval Tasks">
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <p className="mb-2 text-2xl font-bold text-amber-600">{data.approvalSummary.pendingApprovals}</p>
                <p className="text-sm text-slate-500">Pending tasks waiting for your approval</p>
              </div>
            </DashboardCard>
          </div>
        )}
      </div>
    </div>
  );
};