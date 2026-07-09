import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';

import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { GuestRoute } from '@/components/common/GuestRoute';

// Feature Pages
import { LoginPage } from '@/features/auth/LoginPage';
import { ForgotPasswordPage } from '@/features/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/features/auth/ResetPasswordPage';
import { NotFoundPage } from '@/features/auth/NotFoundPage';
import { ForbiddenPage } from '@/features/auth/ForbiddenPage';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { EmployeesPage } from '@/features/employees/EmployeesPage';
import { CreateEmployeePage } from '@/features/employees/pages/CreateEmployeePage';
import { EmployeeDetailPage } from '@/features/employees/pages/EmployeeDetailPage';
import { EditEmployeePage } from '@/features/employees/pages/EditEmployeePage';
import { OrganizationPage } from '@/features/organization/OrganizationPage';
import { BranchPage } from '@/features/organization/pages/BranchPage';
import { OrgUnitPage } from '@/features/organization/pages/OrgUnitPage';
import { PositionPage } from '@/features/organization/pages/PositionPage';
import { JobLevelPage } from '@/features/organization/pages/JobLevelPage';
import { GradePage } from '@/features/organization/pages/GradePage';
import { AttendancePage } from '@/features/attendance/AttendancePage';
import { LeavePage } from '@/features/leave/LeavePage';
import { OvertimePage } from '@/features/overtime/OvertimePage';
import { ApprovalsPage } from '@/features/approvals/ApprovalsPage';
import { ReportsPage } from '@/features/reports/ReportsPage';
import { AdminPage } from '@/features/admin/AdminPage';
import { GlobalError } from '@/components/common/GlobalError';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/app/dashboard" replace />, // guest route/protected route will handle actual redirects
  },
  {
    path: '/login',
    element: (
      <GuestRoute>
        <LoginPage />
      </GuestRoute>
    ),
  },
  {
    path: '/forgot-password',
    element: (
      <GuestRoute>
        <ForgotPasswordPage />
      </GuestRoute>
    ),
  },
  {
    path: '/reset-password',
    element: (
      <GuestRoute>
        <ResetPasswordPage />
      </GuestRoute>
    ),
  },
  {
    path: '/app',
    errorElement: <GlobalError />,
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/app/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'employees',
        element: <EmployeesPage />,
      },
      {
        path: 'employees/create',
        element: <CreateEmployeePage />,
      },
      {
        path: 'employees/:id',
        element: <EmployeeDetailPage />,
      },
      {
        path: 'employees/:id/edit',
        element: <EditEmployeePage />,
      },
      {
        path: 'organization',
        children: [
          {
            index: true,
            element: <OrganizationPage />,
          },
          {
            path: 'branches',
            element: <BranchPage />,
          },
          {
            path: 'org-units',
            element: <OrgUnitPage />,
          },
          {
            path: 'positions',
            element: <PositionPage />,
          },
          {
            path: 'job-levels',
            element: <JobLevelPage />,
          },
          {
            path: 'grades',
            element: <GradePage />,
          },
        ]
      },
      {
        path: 'attendance',
        element: <AttendancePage />,
      },
      {
        path: 'leave',
        element: <LeavePage />,
      },
      {
        path: 'overtime',
        element: <OvertimePage />,
      },
      {
        path: 'approvals',
        element: <ApprovalsPage />,
      },
      {
        path: 'reports',
        element: <ReportsPage />,
      },
      {
        path: 'admin',
        element: <AdminPage />,
      },
    ],
  },
  {
    path: '/403',
    element: <ForbiddenPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
