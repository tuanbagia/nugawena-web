import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/common/EmptyState';

export const OvertimePage: React.FC = () => {
  return (
    <div>
      <PageHeader title="Overtime" />
      <EmptyState title="Overtime module coming soon" />
    </div>
  );
};

