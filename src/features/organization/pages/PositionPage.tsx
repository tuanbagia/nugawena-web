import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTableShell } from '@/components/common/DataTableShell';
import type { Column } from '@/components/common/DataTableShell';
import { usePositions } from '../hooks/usePositions';
import type { Position } from '../types/organizationTypes';
import { StatusBadge } from '@/components/common/StatusBadge';
import { RowActions } from '@/components/common/RowActions';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { PermissionGuard } from '@/components/common/PermissionGuard';
import { useAuth } from '@/lib/auth/useAuth';

export const PositionPage: React.FC = () => {
  const { data: positions = [], isLoading, isError } = usePositions();
  const { hasPermission } = useAuth();
  
  const canManage = hasPermission('organization.position.manage');

  const columns: Column<Position>[] = [
    { key: 'code', header: 'Position Code' },
    { key: 'name', header: 'Position Name' },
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
        <PageHeader title="Positions" description="Manage job titles and roles within the organization." />
        <PermissionGuard permissions={['organization.position.manage']}>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Position
          </Button>
        </PermissionGuard>
      </div>

      <DataTableShell
        columns={columns}
        data={positions}
        isLoading={isLoading}
        isError={isError}
        emptyTitle="No positions found"
        emptyDescription="Get started by creating a new position."
      />
    </div>
  );
};
