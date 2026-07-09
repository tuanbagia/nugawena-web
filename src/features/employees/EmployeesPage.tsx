import React, { useState } from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTableShell } from '@/components/common/DataTableShell';
import type { Column } from '@/components/common/DataTableShell';
import { PaginationBar } from '@/components/common/PaginationBar';
import { useEmployees } from './hooks/useEmployees';
import type { EmployeeListItem } from './types/employeeTypes';
import { StatusBadge } from '@/components/common/StatusBadge';
import { RowActions } from '@/components/common/RowActions';
import { Button } from '@/components/ui/button';
import { Plus, Search } from 'lucide-react';
import { PermissionGuard } from '@/components/common/PermissionGuard';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';

export const EmployeesPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const pageSize = 10;

  const { data, isLoading, isError } = useEmployees({ page, pageSize, search });
  const navigate = useNavigate();

  const columns: Column<EmployeeListItem>[] = [
    { key: 'employeeNumber', header: 'Emp No' },
    { key: 'fullName', header: 'Name', className: 'font-medium text-slate-900' },
    { key: 'positionName', header: 'Position', render: (row) => row.positionName || '-' },
    { key: 'orgUnitName', header: 'Org Unit', render: (row) => row.orgUnitName || '-' },
    { key: 'branchName', header: 'Branch', render: (row) => row.branchName || '-' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (row) => (
        <div className="flex justify-end">
          <RowActions
            viewLabel="Detail"
            onView={() => navigate(`/app/employees/${row.id}`)}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <PageHeader title="Employees" description="Manage employee directory and information." />
        <PermissionGuard permissions={['people.employee.create']}>
          <Button onClick={() => navigate('/app/employees/create')}>
            <Plus className="mr-2 h-4 w-4" /> Add Employee
          </Button>
        </PermissionGuard>
      </div>

      <div className="bg-white p-4 border rounded-md shadow-sm">
        <div className="flex mb-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input
              type="text"
              placeholder="Search employee..."
              className="pl-9"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1); // Reset page on search
              }}
            />
          </div>
        </div>

        <DataTableShell
          columns={columns}
          data={data?.items || []}
          isLoading={isLoading}
          isError={isError}
          emptyTitle="No employees found"
          emptyDescription={search ? "Try adjusting your search criteria." : "Get started by creating a new employee."}
        />

        {data && data.totalCount > 0 && (
          <PaginationBar
            currentPage={page}
            totalPages={data.totalPages}
            pageSize={pageSize}
            totalCount={data.totalCount}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  );
};

