import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

type SummaryMetricCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
};

export const SummaryMetricCard: React.FC<SummaryMetricCardProps> = ({
  title,
  value,
  description,
  icon,
}) => {
  return (
    <Card>
      <CardContent className="flex items-center p-6">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <div className="mt-2 flex items-baseline">
            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {value ?? 0}
            </h3>
          </div>
          {description && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
        {icon && (
          <div className="ml-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {icon}
          </div>
        )}
      </CardContent>
    </Card>
  );
};