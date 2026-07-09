import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Loader2, AlertCircle, Users, CheckSquare, CalendarOff, Clock, UserPlus, Building, FileText } from 'lucide-react';
import { useHrDashboard } from '../hooks/useHrDashboard';
import { StatCard } from '@/components/common/StatCard';
import { SectionCard } from '@/components/common/SectionCard';
import { ChartCard } from '@/components/common/ChartCard';
import { QuickActionCard } from '@/components/common/QuickActionCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export const HrDashboardPage: React.FC = () => {
  const { data, isLoading, isError } = useHrDashboard();

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center text-red-500">
        <AlertCircle className="mb-4 h-12 w-12" />
        <h3 className="text-lg font-semibold">Failed to load dashboard</h3>
        <p className="text-sm">Please try again later.</p>
      </div>
    );
  }

  // Dummy data for charts since actual API might not have trend data yet
  const attendanceData = [
    { name: 'Mon', present: 145, absent: 5 },
    { name: 'Tue', present: 148, absent: 2 },
    { name: 'Wed', present: 142, absent: 8 },
    { name: 'Thu', present: 147, absent: 3 },
    { name: 'Fri', present: 135, absent: 15 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <PageHeader 
          title="Overview" 
          description="Good morning! Here's what's happening today." 
        />
        <div className="text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Employees"
          value={data.employeeSummary.activeEmployees}
          icon={<Users className="h-5 w-5" />}
          trend={{ value: 2.5, label: "vs last month", isPositive: true }}
        />
        <StatCard
          title="Present Today"
          value={data.attendanceSummary.presentToday}
          icon={<CheckSquare className="h-5 w-5" />}
          trend={{ value: 95, label: "attendance rate", isPositive: true }}
        />
        <StatCard
          title="Pending Leaves"
          value={data.leaveSummary.pendingLeaveRequests}
          icon={<CalendarOff className="h-5 w-5" />}
        />
        <StatCard
          title="Pending Overtime"
          value={data.overtimeSummary.pendingOvertimeRequests}
          icon={<Clock className="h-5 w-5" />}
        />
      </div>

      {/* Bento Grid Layout */}
      <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-12">
        
        {/* Main Chart - Spans 8 columns */}
        <div className="md:col-span-3 lg:col-span-8">
          <ChartCard title="Attendance Trends" description="Weekly attendance overview">
            <BarChart data={attendanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
              <Tooltip 
                cursor={{ fill: '#F1F5F9' }} 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="present" name="Present" fill="#059669" radius={[4, 4, 0, 0]} />
              <Bar dataKey="absent" name="Absent" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartCard>
        </div>

        {/* Side Panel - Spans 4 columns */}
        <div className="md:col-span-3 lg:col-span-4 flex flex-col gap-6">
          <SectionCard title="Quick Actions" className="flex-1">
            <div className="flex flex-col gap-3">
              <QuickActionCard 
                title="Add Employee" 
                description="Register a new team member" 
                icon={<UserPlus />} 
                to="/app/employees/new" 
              />
              <QuickActionCard 
                title="Review Approvals" 
                description={`${data.approvalSummary.pendingByModule?.reduce((acc, curr) => acc + curr.totalPending, 0) || 0} pending requests`} 
                icon={<CheckSquare />} 
                to="/app/approvals" 
              />
              <QuickActionCard 
                title="Manage Branches" 
                description="Organization structure" 
                icon={<Building />} 
                to="/app/organization" 
              />
            </div>
          </SectionCard>
        </div>

        {/* Bottom Left - Detailed Attendance Summary */}
        <div className="md:col-span-3 lg:col-span-6">
          <SectionCard title="Today's Attendance" icon={<Clock className="h-5 w-5" />}>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">On Time</span>
                </div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">{data.attendanceSummary.presentToday}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-amber-500"></div>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Late</span>
                </div>
                <span className="text-lg font-bold text-amber-600">{data.attendanceSummary.lateToday}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">On Leave</span>
                </div>
                <span className="text-lg font-bold text-blue-600">{data.attendanceSummary.onLeaveToday}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Absent</span>
                </div>
                <span className="text-lg font-bold text-red-600">{data.attendanceSummary.absentToday}</span>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Bottom Right - Approvals Breakdown */}
        <div className="md:col-span-3 lg:col-span-6">
          <SectionCard title="Pending Approvals" icon={<FileText className="h-5 w-5" />}>
            <div className="grid grid-cols-2 gap-4">
              {(!data.approvalSummary.pendingByModule || data.approvalSummary.pendingByModule.length === 0) ? (
                <div className="col-span-2 py-8 text-center text-sm text-slate-500">
                  You're all caught up! No pending approvals.
                </div>
              ) : (
                data.approvalSummary.pendingByModule.map((mod) => (
                  <div key={mod.sourceModule} className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/50">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{mod.sourceModule}</p>
                    <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{mod.totalPending}</p>
                  </div>
                ))
              )}
            </div>
          </SectionCard>
        </div>

      </div>
    </div>
  );
};