import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTableShell } from '@/components/common/DataTableShell';
import type { Column } from '@/components/common/DataTableShell';
import { useOrgUnits } from '../hooks/useOrgUnits';
import type { OrgUnit } from '../types/organizationTypes';
import { StatusBadge } from '@/components/common/StatusBadge';
import { RowActions } from '@/components/common/RowActions';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { PermissionGuard } from '@/components/common/PermissionGuard';
import { useAuth } from '@/lib/auth/useAuth';

export const OrgUnitPage: React.FC = () => {
  const { data: orgUnits = [], isLoading, isError } = useOrgUnits();
  const { hasPermission } = useAuth();
  
  const canManage = hasPermission('organization.org_unit.manage');

  const columns: Column<OrgUnit>[] = [
    { key: 'code', header: 'Org Unit Code' },
    { key: 'name', header: 'Org Unit Name' },
    { key: 'parentOrgUnitName', header: 'Parent Org Unit', render: (row) => row.parentOrgUnitName || '-' },
    { key: 'orgUnitLevel', header: 'Level' },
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
        <PageHeader title="Organization Units" description="Manage departments, divisions, and team structures." />
        <PermissionGuard permissions={['organization.org_unit.manage']}>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Org Unit
          </Button>
        </PermissionGuard>
      </div>

      <DataTableShell
        columns={columns}
        data={orgUnits}
        isLoading={isLoading}
        isError={isError}
        emptyTitle="No organization units found"
        emptyDescription="Get started by creating a new org unit."
      />
    </div>
  );
};
