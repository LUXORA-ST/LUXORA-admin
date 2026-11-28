import { env } from '#/lib/env'
import type { AdminUser } from '#/types/admin'

export const mockAdminUser: AdminUser = {
  id: 'admin-1',
  name: 'Amina Okafor',
  email: env.demoEmail,
  role: 'owner',
}

export const demoCredentials = {
  email: env.demoEmail,
  password: env.demoPassword,
} as const
