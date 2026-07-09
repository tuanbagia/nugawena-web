import React from 'react';
import { cn } from '@/lib/utils';
import { ResponsiveContainer } from 'recharts';

interface ChartCardProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactElement; // Should be a Recharts component
  className?: string;
  height?: number | string;
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  description,
  action,
  children,
  className,
  height = 300,
}) => {
  return (
    <div className={cn("flex flex-col rounded-xl border border-slate-200 bg-white shadow-soft transition-all hover:shadow-soft-lg dark:border-slate-800 dark:bg-slate-950", className)}>
      <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-50">{title}</h3>
          {description && <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className="p-5" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
