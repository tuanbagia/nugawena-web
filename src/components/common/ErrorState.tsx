import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ 
  title = 'Something went wrong', 
  message = 'An error occurred while loading this content.',
  onRetry
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900/50 min-h-[300px]">
      <AlertCircle className="h-10 w-10 text-red-500 mb-4" />
      <h3 className="text-lg font-medium text-red-900 dark:text-red-200">{title}</h3>
      <p className="text-sm text-red-600 dark:text-red-400 mt-1 max-w-sm">{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="mt-6">
          Try Again
        </Button>
      )}
    </div>
  );
};
