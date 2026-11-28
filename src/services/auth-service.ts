import {
  adminSessionSchema,
  adminUserSchema,
} from '#/schemas/auth-schema'
import { mutationResultSchema } from '#/schemas/pagination-schema'
import { env } from '#/lib/env'
import { ApiError } from '#/services/api-error'
import { apiRequest } from '#/services/http-client'
import { endpoints } from '#/services/endpoints'
import {
  changePasswordFn,
  loginFn,
  logoutFn,
  sessionFn,
  updateProfileFn,
} from '#/server/auth'
import type {
  AdminSession,
  AdminUser,
  LoginInput,
  ProfileFormValues,
} from '#/types/admin'

export function login(input: LoginInput): Promise<AdminSession> {
  if (env.apiMode === 'mock') {
    return loginFn({ data: input })
  }
  return apiRequest(endpoints.auth.login, adminSessionSchema, {
    method: 'POST',
    body: input,
  })
}

export async function fetchSession(
  signal?: AbortSignal,
): Promise<AdminSession | null> {
  if (env.apiMode === 'mock') {
    return sessionFn()
  }

  try {
    return await apiRequest(endpoints.auth.me, adminSessionSchema, { signal })
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null
    throw error
  }
}

export function logout(): Promise<{ success: true }> {
  if (env.apiMode === 'mock') {
    return logoutFn()
  }
  return apiRequest(endpoints.auth.logout, mutationResultSchema, {
    method: 'POST',
  })
}

export function updateProfile(input: ProfileFormValues): Promise<AdminUser> {
  if (env.apiMode === 'mock') {
    return updateProfileFn({ data: input })
  }
  return apiRequest(endpoints.profile, adminUserSchema, {
    method: 'PATCH',
    body: input,
  })
}

export function changePassword(input: {
  currentPassword: string
  newPassword: string
}): Promise<{ success: true }> {
  if (env.apiMode === 'mock') {
    return changePasswordFn({ data: input })
  }
  return apiRequest(endpoints.password, mutationResultSchema, {
    method: 'POST',
    body: input,
  })
}
