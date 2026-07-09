import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 min-h-[300px]">
      <Loader2 className="h-8 w-8 animate-spin text-slate-400 mb-4" />
      <p className="text-sm text-slate-500">{message}</p>
    </div>
  );
};
