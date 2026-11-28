import type { ZodType } from 'zod'
import { env } from '#/lib/env'
import { ApiError } from '#/services/api-error'
import { handleMockRequest } from '#/services/mock/mock-router'

export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'

export type QueryParams = Record<
  string,
  string | number | boolean | null | undefined
>

export interface RequestOptions {
  method?: HttpMethod
  body?: unknown
  signal?: AbortSignal
  query?: QueryParams
}

function buildQuery(query?: QueryParams): string {
  if (!query) return ''

  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') continue
    params.set(key, String(value))
  }

  const serialized = params.toString()
  return serialized ? `?${serialized}` : ''
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

async function parseApiError(response: Response): Promise<ApiError> {
  let message = response.statusText || 'The request could not be completed.'
  let code = 'request_failed'

  let payload: unknown = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  const details = payload

  if (isRecord(payload)) {
    if (typeof payload.code === 'string') code = payload.code
    const detail = payload.detail

    if (typeof detail === 'string' && detail.trim()) {
      message = detail
    } else if (Array.isArray(detail) && detail.length > 0) {
      const first = detail[0]
      if (isRecord(first) && typeof first.msg === 'string') {
        message = first.msg
      }
    }
  }

  return new ApiError(message, response.status, code, details)
}

export async function apiRequest<T>(
  path: string,
  schema: ZodType<T>,
  options: RequestOptions = {},
): Promise<T> {
  const method = options.method ?? 'GET'
  const fullPath = `${path}${buildQuery(options.query)}`

  if (env.apiMode === 'mock') {
    return handleMockRequest(fullPath, schema, {
      method,
      body: options.body,
      signal: options.signal,
    })
  }

  if (!env.apiBaseUrl) {
    throw new ApiError(
      'The admin API is not configured.',
      500,
      'missing_api_base_url',
    )
  }

  let response: Response
  try {
    response = await fetch(`${env.apiBaseUrl}${fullPath}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      credentials: 'include',
      signal: options.signal,
    })
  } catch {
    throw new ApiError(
      'Could not reach the admin API. Check your connection and try again.',
      0,
      'network_error',
    )
  }

  if (!response.ok) {
    throw await parseApiError(response)
  }

  const payload: unknown = await response.json()
  return schema.parse(payload)
}
