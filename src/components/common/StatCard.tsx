import React from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    label: string;
    isPositive?: boolean;
  };
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  className,
}) => {
  return (
    <div className={cn("flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-soft transition-all hover:shadow-soft-lg dark:border-slate-800 dark:bg-slate-950", className)}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
        {icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-500">
            {icon}
          </div>
        )}
      </div>
      <div>
        <p className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{value}</p>
        {trend && (
          <p className="mt-2 text-sm">
            <span className={cn("font-medium", trend.isPositive ? "text-emerald-600 dark:text-emerald-500" : "text-red-600 dark:text-red-500")}>
              {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
            </span>
            <span className="ml-1 text-slate-500 dark:text-slate-400">{trend.label}</span>
          </p>
        )}
      </div>
    </div>
  );
};
