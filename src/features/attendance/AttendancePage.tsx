import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

export const AttendancePage: React.FC = () => {
  return (
    <div>
      <PageHeader title="Attendance" />
      <EmptyState title="Attendance module coming soon" />
    </div>
  );
};

