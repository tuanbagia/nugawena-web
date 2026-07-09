import React from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { EmptyState } from './EmptyState';

export interface Column<T> {
  key: string;
  header: React.ReactNode;
  render?: (row: T) => React.ReactNode;
  className?: string;
}

interface DataTableShellProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  isError?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function DataTableShell<T extends Record<string, any>>({
  columns,
  data,
  isLoading,
  isError,
  emptyTitle = 'No data found',
  emptyDescription,
}: DataTableShellProps<T>) {
  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-red-500 border rounded-md bg-white">
        <AlertCircle className="mb-4 h-8 w-8" />
        <h3 className="text-lg font-semibold">Failed to load data</h3>
        <p className="text-sm">Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-auto border rounded-md bg-white shadow-sm">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className={`px-6 py-3 font-medium ${col.className || ''}`}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-10 text-center">
                <div className="flex justify-center items-center text-slate-400">
                  <Loader2 className="h-6 w-6 animate-spin mr-2" />
                  <span>Loading data...</span>
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-10">
                <EmptyState title={emptyTitle} description={emptyDescription} />
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={i} className="bg-white border-b hover:bg-slate-50 transition-colors last:border-0">
                {columns.map((col) => (
                  <td key={col.key} className={`px-6 py-4 whitespace-nowrap ${col.className || ''}`}>
                    {col.render ? col.render(row) : row[col.key as keyof T] as React.ReactNode}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
