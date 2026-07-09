import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const normalized = status?.toUpperCase() || 'UNKNOWN';
  
  let variant: 'default' | 'secondary' | 'destructive' | 'outline' = 'default';
  let customClass = '';

  switch (normalized) {
    case 'ACTIVE':
    case 'APPROVED':
    case 'SUCCESS':
    case 'COMPLETED':
    case 'PRESENT':
      customClass = 'bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400 border-transparent';
      break;
    case 'PENDING':
    case 'IN_PROGRESS':
    case 'WAITING':
    case 'LATE':
    case 'SUBMITTED':
      customClass = 'bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400 border-transparent';
      break;
    case 'REJECTED':
    case 'FAILED':
    case 'CANCELLED':
    case 'CANCELED':
    case 'INACTIVE':
    case 'ABSENT':
      variant = 'destructive';
      break;
    case 'LEAVE':
      customClass = 'bg-blue-100 text-blue-800 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 border-transparent';
      break;
    case 'NO_SHIFT':
    case 'NO_CALENDAR':
    default:
      variant = 'secondary';
  }

  return (
    <Badge variant={variant} className={cn(customClass, className)}>
      {status}
    </Badge>
  );
};
