import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/lib/auth/authStore';
import { hasPermission } from '@/lib/auth/permissions';
import { HrDashboardPage } from './HrDashboardPage';
import { ManagerDashboardPage } from './ManagerDashboardPage';
import { EmployeeDashboardPage } from './EmployeeDashboardPage';

export const DashboardPage: React.FC = () => {
  const { roleCodes } = useAuthStore();
  const isSuperAdmin = roleCodes.includes('SUPER_ADMIN');

  if (isSuperAdmin || hasPermission('dashboard.hr.view')) {
    return <HrDashboardPage />;
  }

  if (hasPermission('dashboard.manager.view')) {
    return <ManagerDashboardPage />;
  }

  if (hasPermission('dashboard.employee.view')) {
    return <EmployeeDashboardPage />;
  }

  return <Navigate to="/403" replace />;
};