import React from 'react';
import { Button } from '@/components/ui/button';
import { Edit, Trash2, Eye } from 'lucide-react';

interface RowActionsProps {
  onView?: () => void;
  onEdit?: () => void;
  onDeactivate?: () => void;
  viewLabel?: string;
  editLabel?: string;
  deactivateLabel?: string;
}

export const RowActions: React.FC<RowActionsProps> = ({
  onView,
  onEdit,
  onDeactivate,
  viewLabel = 'View',
  editLabel = 'Edit',
  deactivateLabel = 'Deactivate',
}) => {
  return (
    <div className="flex items-center gap-2">
      {onView && (
        <Button variant="ghost" size="sm" onClick={onView} className="h-8 px-2 text-slate-600 hover:text-slate-900">
          <Eye className="h-4 w-4 mr-1" />
          <span className="sr-only sm:not-sr-only sm:text-xs">{viewLabel}</span>
        </Button>
      )}
      {onEdit && (
        <Button variant="ghost" size="sm" onClick={onEdit} className="h-8 px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
          <Edit className="h-4 w-4 mr-1" />
          <span className="sr-only sm:not-sr-only sm:text-xs">{editLabel}</span>
        </Button>
      )}
      {onDeactivate && (
        <Button variant="ghost" size="sm" onClick={onDeactivate} className="h-8 px-2 text-red-600 hover:text-red-700 hover:bg-red-50">
          <Trash2 className="h-4 w-4 mr-1" />
          <span className="sr-only sm:not-sr-only sm:text-xs">{deactivateLabel}</span>
        </Button>
      )}
    </div>
  );
};
