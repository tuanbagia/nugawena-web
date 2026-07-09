import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Loader2, AlertCircle, Users, CheckSquare, Clock, UsersRound, CalendarOff } from 'lucide-react';
import { useManagerDashboard } from '../hooks/useManagerDashboard';
import { SummaryMetricCard } from '../components/SummaryMetricCard';
import { PendingApprovalsCard } from '../components/PendingApprovalsCard';
import { RecentRequestsCard } from '../components/RecentRequestsCard';

export const ManagerDashboardPage: React.FC = () => {
  const { data, isLoading, isError } = useManagerDashboard();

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
        title="Manager Dashboard" 
        description="Overview of your team's attendance and pending requests." 
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <SummaryMetricCard
          title="Total Team"
          value={data.teamSummary.totalTeamMembers}
          icon={<Users className="h-5 w-5" />}
        />
        <SummaryMetricCard
          title="Present"
          value={data.teamSummary.presentToday}
          icon={<CheckSquare className="h-5 w-5 text-green-500" />}
        />
        <SummaryMetricCard
          title="Late"
          value={data.teamSummary.lateToday}
          icon={<Clock className="h-5 w-5 text-amber-500" />}
        />
        <SummaryMetricCard
          title="Absent"
          value={data.teamSummary.absentToday}
          icon={<UsersRound className="h-5 w-5 text-red-500" />}
        />
        <SummaryMetricCard
          title="On Leave"
          value={data.teamSummary.onLeaveToday}
          icon={<CalendarOff className="h-5 w-5 text-blue-500" />}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <PendingApprovalsCard data={data.approvalSummary} />
        </div>
        <div className="lg:col-span-2">
          <RecentRequestsCard title="Recent Team Requests" items={data.recentTeamRequests} />
        </div>
      </div>
    </div>
  );
};