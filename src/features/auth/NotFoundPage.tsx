import React from 'react';
import { ErrorState } from '@/components/common/ErrorState';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="flex h-screen items-center justify-center">
      <ErrorState title="404 - Not Found" message="The page you are looking for does not exist." />
    </div>
  );
};

