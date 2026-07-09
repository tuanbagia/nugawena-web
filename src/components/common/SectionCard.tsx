import React from 'react';
import { cn } from '@/lib/utils';

interface SectionCardProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  title,
  description,
  icon,
  children,
  className,
  action,
}) => {
  return (
    <div className={cn("rounded-xl border border-slate-200 bg-white shadow-soft transition-all hover:shadow-soft-lg dark:border-slate-800 dark:bg-slate-950", className)}>
      {(title || icon || action) && (
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
          <div className="flex items-center space-x-3">
            {icon && <div className="text-emerald-600 dark:text-emerald-500">{icon}</div>}
            <div>
              {title && <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">{title}</h3>}
              {description && <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>}
            </div>
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};
