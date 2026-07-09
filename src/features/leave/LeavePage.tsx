import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

export const LeavePage: React.FC = () => {
  return (
    <div>
      <PageHeader title="Leave" />
      <EmptyState title="Leave module coming soon" />
    </div>
  );
};

