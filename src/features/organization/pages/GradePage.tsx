import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTableShell } from '@/components/common/DataTableShell';
import type { Column } from '@/components/common/DataTableShell';
import { useGrades } from '../hooks/useGrades';
import type { Grade } from '../types/organizationTypes';
import { StatusBadge } from '@/components/common/StatusBadge';
import { RowActions } from '@/components/common/RowActions';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { PermissionGuard } from '@/components/common/PermissionGuard';
import { useAuth } from '@/lib/auth/useAuth';

export const GradePage: React.FC = () => {
  const { data: grades = [], isLoading, isError } = useGrades();
  const { hasPermission } = useAuth();
  
  const canManage = hasPermission('organization.grade.manage');

  const columns: Column<Grade>[] = [
    { key: 'code', header: 'Grade Code' },
    { key: 'name', header: 'Grade Name' },
    { key: 'gradeLevel', header: 'Level' },
    {
      key: 'isActive',
      header: 'Status',
      render: (row) => <StatusBadge status={row.isActive ? 'ACTIVE' : 'INACTIVE'} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (row) => (
        <div className="flex justify-end">
          <RowActions
            onEdit={canManage ? () => console.log('Edit', row.id) : undefined}
            onDeactivate={canManage && row.isActive ? () => console.log('Deactivate', row.id) : undefined}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Grades" description="Manage salary grades and compensation bands." />
        <PermissionGuard permissions={['organization.grade.manage']}>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Grade
          </Button>
        </PermissionGuard>
      </div>

      <DataTableShell
        columns={columns}
        data={grades}
        isLoading={isLoading}
        isError={isError}
        emptyTitle="No grades found"
        emptyDescription="Get started by creating a new grade."
      />
    </div>
  );
};
