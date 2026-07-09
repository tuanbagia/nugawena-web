import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  CalendarClock, 
  CalendarOff, 
  Clock, 
  CheckSquare, 
  FileBarChart, 
  Settings 
} from 'lucide-react';
import { hasAnyPermission } from '@/lib/auth/permissions';
import { cn } from '@/lib/utils';

export const menuItems = [
  {
    label: "Dashboard",
    path: "/app/dashboard",
    icon: LayoutDashboard,
    permissionAny: [
      "dashboard.employee.view",
      "dashboard.manager.view",
      "dashboard.hr.view",
    ],
  },
  {
    label: "People",
    path: "/app/employees",
    icon: Users,
    permissionAny: ["people.employee.view"],
  },
  {
    label: "Organization",
    path: "/app/organization",
    icon: Building2,
    permissionAny: ["org.company.view", "org.branch.view"],
  },
  {
    label: "Attendance",
    path: "/app/attendance",
    icon: CalendarClock,
    permissionAny: ["time.attendance.view", "time.attendance.manage"],
  },
  {
    label: "Leave",
    path: "/app/leave",
    icon: CalendarOff,
    permissionAny: ["time.leave.view", "time.leave.request"],
  },
  {
    label: "Overtime",
    path: "/app/overtime",
    icon: Clock,
    permissionAny: ["time.overtime.view", "time.overtime.request"],
  },
  {
    label: "Approvals",
    path: "/app/approvals",
    icon: CheckSquare,
    permissionAny: ["approval.request.view", "approval.request.approve"],
  },
  {
    label: "Reports",
    path: "/app/reports",
    icon: FileBarChart,
    permissionAny: ["report.hr.view", "report.time.view"],
  },
  {
    label: "Administration",
    path: "/app/admin",
    icon: Settings,
    permissionAny: [
      "admin.user.view",
      "admin.role.view",
      "admin.lookup.view",
      "admin.system_parameter.view",
    ],
  },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-100 bg-white pt-16 shadow-[2px_0_8px_rgba(0,0,0,0.02)] dark:border-slate-800 dark:bg-slate-950">
      <div className="h-full overflow-y-auto px-4 py-6">
        <div className="mb-8 px-2">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm">
              <span className="text-lg font-bold">N</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Nugawena</h2>
          </div>
        </div>
        
        <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Menu
        </div>
        
        <ul className="space-y-1 font-medium">
          {menuItems.map((item) => {
            const isAllowed = hasAnyPermission(item.permissionAny);
            if (!isAllowed) return null;

            const Icon = item.icon;

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => cn(
                    "flex items-center rounded-lg px-3 py-2.5 text-sm transition-all duration-200",
                    isActive 
                      ? "bg-emerald-50 text-emerald-700 font-semibold dark:bg-emerald-900/30 dark:text-emerald-400" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-emerald-600 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-emerald-400"
                  )}
                >
                  <Icon className={cn("mr-3 h-5 w-5 transition-colors", "opacity-80")} />
                  {item.label}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

