import * as z from "zod";

export const loginSchema = z.object({
  tenantCode: z.string().min(1, "Tenant Code is required"),
  identifier: z.string().min(1, "Username/Email is required"),
  password: z.string().min(1, "Password is required"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
