import { ApiError } from '#/services/api-error'

export function isUnauthorizedError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401
}

export function getErrorCode(error: unknown): string | null {
  return error instanceof ApiError ? error.code : null
}
