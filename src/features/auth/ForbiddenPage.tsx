import React from 'react';
import { ErrorState } from '@/components/common/ErrorState';

export const ForbiddenPage: React.FC = () => {
  return (
    <div className="flex h-screen items-center justify-center">
      <ErrorState title="403 - Forbidden" message="You do not have permission to access this page." />
    </div>
  );
};

