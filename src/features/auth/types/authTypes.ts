export type AuthUser = {
  id: string;
  tenantId: string;
  employeeId?: string | null;
  displayName: string;
  email?: string | null;
  roles: string[];
  permissions: string[];
};

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  expiresAt?: string;
  user: AuthUser;
};
