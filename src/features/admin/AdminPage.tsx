import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

export const AdminPage: React.FC = () => {
  return (
    <div>
      <PageHeader title="Admin" />
      <EmptyState title="Admin module coming soon" />
    </div>
  );
};

