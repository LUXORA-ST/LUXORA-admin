import { adminUserSchema } from '#/schemas/auth-schema'
import { mutationResultSchema } from '#/schemas/pagination-schema'
import { apiRequest } from '#/services/http-client'
import { endpoints } from '#/services/endpoints'
import type { AdminUser, ProfileFormValues } from '#/types/admin'

export function updateProfile(input: ProfileFormValues): Promise<AdminUser> {
  return apiRequest(endpoints.profile, adminUserSchema, {
    method: 'PATCH',
    body: input,
  })
}

export function changePassword(input: {
  currentPassword: string
  newPassword: string
}): Promise<{ success: true }> {
  return apiRequest(endpoints.password, mutationResultSchema, {
    method: 'POST',
    body: input,
  })
}
