import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

export const ReportsPage: React.FC = () => {
  return (
    <div>
      <PageHeader title="Reports" />
      <EmptyState title="Reports module coming soon" />
    </div>
  );
};

