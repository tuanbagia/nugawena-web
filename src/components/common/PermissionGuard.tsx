import React from 'react';
import { hasAnyPermission } from '@/lib/auth/permissions';

interface PermissionGuardProps {
  permissions: string[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const PermissionGuard: React.FC<PermissionGuardProps> = ({ 
  permissions, 
  children, 
  fallback = null 
}) => {
  const isAllowed = hasAnyPermission(permissions);

  if (!isAllowed) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};
