import React from 'react';
import { Clock } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import { StatusBadge } from '@/components/common/StatusBadge';
import type { RecentRequestDto } from '../types/dashboardTypes';

type RecentRequestsCardProps = {
  title: string;
  items: RecentRequestDto[];
};

export const RecentRequestsCard: React.FC<RecentRequestsCardProps> = ({ title, items }) => {
  return (
    <DashboardCard title={title} icon={<Clock className="h-5 w-5" />} contentClassName="p-0">
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {(!items || items.length === 0) ? (
          <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No recent requests.
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-50">
                  {item.requestNumber} <span className="text-xs font-normal text-slate-500">({item.requestType})</span>
                </p>
                <div className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  {item.requesterName && <span>{item.requesterName} • </span>}
                  <span>{item.requestDate || '-'}</span>
                </div>
              </div>
              <StatusBadge status={item.status} />
            </div>
          ))
        )}
      </div>
    </DashboardCard>
  );
};