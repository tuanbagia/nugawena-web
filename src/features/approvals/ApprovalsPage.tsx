import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

export const ApprovalsPage: React.FC = () => {
  return (
    <div>
      <PageHeader title="Approvals" />
      <EmptyState title="Approvals module coming soon" />
    </div>
  );
};

