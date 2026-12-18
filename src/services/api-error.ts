export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly details?: unknown

  constructor(
    message: string,
    status = 500,
    code = 'api_error',
    details?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function extractDetailMessages(detail: unknown): string[] {
  if (typeof detail === 'string') {
    const message = detail.trim()
    return message ? [message] : []
  }

  if (!Array.isArray(detail)) return []

  const messages: string[] = []
  const seen = new Set<string>()

  for (const item of detail) {
    const message =
      typeof item === 'string'
        ? item.trim()
        : isRecord(item) && typeof item.msg === 'string'
          ? item.msg.trim()
          : ''

    if (message && !seen.has(message)) {
      seen.add(message)
      messages.push(message)
    }
  }

  return messages
}

export async function parseApiErrorResponse(
  response: Response,
): Promise<ApiError> {
  let payload: unknown = null
  let fallbackText = ''

  try {
    const text = (await response.text()).trim()
    if (text) {
      try {
        payload = JSON.parse(text)
      } catch {
        fallbackText = text
      }
    }
  } catch {
    payload = null
  }

  let message = response.statusText || 'The request could not be completed.'
  let code = 'request_failed'

  if (isRecord(payload)) {
    if (typeof payload.code === 'string' && payload.code.trim()) {
      code = payload.code.trim()
    }

    const detailMessages = extractDetailMessages(payload.detail)
    if (detailMessages.length > 0) {
      message = detailMessages.join('; ')
    } else if (fallbackText) {
      message = fallbackText
    }
  } else if (fallbackText) {
    message = fallbackText
  }

  return new ApiError(message, response.status, code, payload)
}
