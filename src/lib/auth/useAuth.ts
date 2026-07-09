import { useAuthStore } from './authStore';

export const useAuth = () => {
  const { user, permissions, roleCodes, isAuthenticated } = useAuthStore();

  const hasPermission = (permissionCode: string): boolean => {
    if (roleCodes.includes('SUPER_ADMIN')) return true;
    return permissions.includes(permissionCode);
  };

  const hasAnyPermission = (permissionCodes: string[]): boolean => {
    if (roleCodes.includes('SUPER_ADMIN')) return true;
    return permissionCodes.some((code) => permissions.includes(code));
  };

  const hasAllPermissions = (permissionCodes: string[]): boolean => {
    if (roleCodes.includes('SUPER_ADMIN')) return true;
    return permissionCodes.every((code) => permissions.includes(code));
  };

  return {
    user,
    isAuthenticated,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };
};
