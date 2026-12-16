import { z } from 'zod'
import { env } from '#/lib/env'
import { ApiError } from '#/services/api-error'
import { mockDelay } from '#/services/mock/mock-delay'
import type { ProductImage } from '#/types/product'

const uploadSchema = z.object({
  id: z.string().min(1),
  url: z.string().min(1),
  alt: z.string().nullable().optional(),
})

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
])

function validateFile(file: File): void {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new ApiError(
      'Choose a JPG, PNG, WebP or AVIF image.',
      422,
      'invalid_file_type',
    )
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new ApiError(
      'Images must be 5MB or smaller.',
      422,
      'file_too_large',
    )
  }
}

export async function uploadImage(file: File): Promise<ProductImage> {
  validateFile(file)

  if (env.apiMode === 'mock') {
    await mockDelay(360)
    return {
      id: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      alt: file.name.replace(/\.[^.]+$/, ''),
    }
  }

  if (!env.apiBaseUrl) {
    throw new ApiError(
      'The admin API is not configured.',
      500,
      'missing_api_base_url',
    )
  }

  const formData = new FormData()
  formData.append('file', file)

  let response: Response
  try {
    response = await fetch(`${env.apiBaseUrl}/admin/uploads/images`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    })
  } catch {
    throw new ApiError(
      'Could not upload the image. Check your connection and try again.',
      0,
      'network_error',
    )
  }

  if (!response.ok) {
    throw new ApiError('Could not upload the image.', response.status)
  }

  const payload: unknown = await response.json()
  const parsed = uploadSchema.parse(payload)
  return {
    id: parsed.id,
    url: parsed.url,
    alt: parsed.alt ?? file.name.replace(/\.[^.]+$/, ''),
  }
}

export function revokePreviewUrl(url: string): void {
  if (url.startsWith('blob:')) {
    URL.revokeObjectURL(url)
  }
}

export function isPreviewUrl(url: string): boolean {
  return url.startsWith('blob:')
}
