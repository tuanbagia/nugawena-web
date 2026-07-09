import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTableShell } from '@/components/common/DataTableShell';
import type { Column } from '@/components/common/DataTableShell';
import { useBranches } from '../hooks/useBranches';
import type { Branch } from '../types/organizationTypes';
import { StatusBadge } from '@/components/common/StatusBadge';
import { RowActions } from '@/components/common/RowActions';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { PermissionGuard } from '@/components/common/PermissionGuard';
import { useAuth } from '@/lib/auth/useAuth';

export const BranchPage: React.FC = () => {
  const { data: branches = [], isLoading, isError } = useBranches();
  const { hasPermission } = useAuth();
  
  const canManage = hasPermission('organization.branch.manage');

  const columns: Column<Branch>[] = [
    { key: 'code', header: 'Branch Code' },
    { key: 'name', header: 'Branch Name' },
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
        <PageHeader title="Branches" description="Manage physical office locations." />
        <PermissionGuard permissions={['organization.branch.manage']}>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Branch
          </Button>
        </PermissionGuard>
      </div>

      <DataTableShell
        columns={columns}
        data={branches}
        isLoading={isLoading}
        isError={isError}
        emptyTitle="No branches found"
        emptyDescription="Get started by creating a new branch."
      />
    </div>
  );
};
