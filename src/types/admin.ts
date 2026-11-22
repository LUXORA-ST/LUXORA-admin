import type { z } from 'zod'
import type {
  adminSessionSchema,
  adminUserSchema,
  changePasswordFormSchema,
  loginSchema,
  profileFormSchema,
} from '#/schemas/auth-schema'

export type AdminUser = z.infer<typeof adminUserSchema>
export type AdminSession = z.infer<typeof adminSessionSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type ProfileFormValues = z.infer<typeof profileFormSchema>
export type ChangePasswordFormValues = z.infer<typeof changePasswordFormSchema>
