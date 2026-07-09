import { useAuthStore } from './authStore';

export const hasPermission = (permissionCode: string): boolean => {
  const { permissions, roleCodes } = useAuthStore.getState();
  
  if (roleCodes.includes('SUPER_ADMIN')) return true;
  return permissions.includes(permissionCode);
};

export const hasAnyPermission = (permissionCodes: string[]): boolean => {
  const { permissions, roleCodes } = useAuthStore.getState();
  
  if (roleCodes.includes('SUPER_ADMIN')) return true;
  return permissionCodes.some((code) => permissions.includes(code));
};

export const hasAllPermissions = (permissionCodes: string[]): boolean => {
  const { permissions, roleCodes } = useAuthStore.getState();
  
  if (roleCodes.includes('SUPER_ADMIN')) return true;
  return permissionCodes.every((code) => permissions.includes(code));
};
