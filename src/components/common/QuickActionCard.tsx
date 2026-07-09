import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  to: string;
  className?: string;
}

export const QuickActionCard: React.FC<QuickActionCardProps> = ({
  title,
  description,
  icon,
  to,
  className,
}) => {
  return (
    <Link 
      to={to}
      className={cn(
        "group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-soft transition-all hover:border-emerald-200 hover:shadow-soft-lg dark:border-slate-800 dark:bg-slate-950 dark:hover:border-emerald-800",
        className
      )}
    >
      <div className="flex items-center space-x-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-500 dark:group-hover:bg-emerald-900/40">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-slate-50">{title}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-emerald-500" />
    </Link>
  );
};
