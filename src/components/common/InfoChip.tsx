import React from 'react';
import { cn } from '@/lib/utils';

interface InfoChipProps {
  label: string;
  value: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const InfoChip: React.FC<InfoChipProps> = ({
  label,
  value,
  icon,
  className,
}) => {
  return (
    <div className={cn("flex flex-col gap-1 rounded-lg bg-slate-50 px-4 py-3 dark:bg-slate-900/50", className)}>
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        {icon && <span className="text-slate-400">{icon}</span>}
        {label}
      </div>
      <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
        {value || '-'}
      </div>
    </div>
  );
};
