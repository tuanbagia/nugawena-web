import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTableShell } from '@/components/common/DataTableShell';
import type { Column } from '@/components/common/DataTableShell';
import { useJobLevels } from '../hooks/useJobLevels';
import type { JobLevel } from '../types/organizationTypes';
import { StatusBadge } from '@/components/common/StatusBadge';
import { RowActions } from '@/components/common/RowActions';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { PermissionGuard } from '@/components/common/PermissionGuard';
import { useAuth } from '@/lib/auth/useAuth';

export const JobLevelPage: React.FC = () => {
  const { data: jobLevels = [], isLoading, isError } = useJobLevels();
  const { hasPermission } = useAuth();
  
  const canManage = hasPermission('organization.job_level.manage');

  const columns: Column<JobLevel>[] = [
    { key: 'code', header: 'Job Level Code' },
    { key: 'name', header: 'Job Level Name' },
    { key: 'levelOrdinal', header: 'Ordinal' },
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
        <PageHeader title="Job Levels" description="Manage organizational hierarchy levels." />
        <PermissionGuard permissions={['organization.job_level.manage']}>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Job Level
          </Button>
        </PermissionGuard>
      </div>

      <DataTableShell
        columns={columns}
        data={jobLevels}
        isLoading={isLoading}
        isError={isError}
        emptyTitle="No job levels found"
        emptyDescription="Get started by creating a new job level."
      />
    </div>
  );
};
