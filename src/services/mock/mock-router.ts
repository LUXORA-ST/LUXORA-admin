import type { ZodType } from 'zod'
import { z } from 'zod'
import {
  assignProductsSchema,
  collectionFormSchema,
  collectionReorderSchema,
  collectionSchema,
} from '#/schemas/collection-schema'
import { dashboardSummarySchema } from '#/schemas/dashboard-schema'
import {
  mutationResultSchema,
  paginatedSchema,
} from '#/schemas/pagination-schema'
import {
  productFormSchema,
  productSchema,
  productStatusSchema,
} from '#/schemas/product-schema'
import {
  storeSettingsFormSchema,
  storeSettingsSchema,
} from '#/schemas/store-settings-schema'
import { adminUserSchema, passwordUpdateInputSchema, profileFormSchema } from '#/schemas/auth-schema'
import { ApiError } from '#/services/api-error'
import {
  assignProductsToCollection,
  changeAdminPassword,
  createCollection,
  createProduct,
  deleteCollection,
  deleteProduct,
  getAdminUser,
  getDashboardSummary,
  getProduct,
  getSettings,
  listCollections,
  listProducts,
  reorderCollections,
  updateAdminProfile,
  updateCollection,
  updateProduct,
  updateProductStatus,
  updateSettings,
} from '#/services/mock/mock-db'
import { mockDelay } from '#/services/mock/mock-delay'
import type { HttpMethod } from '#/services/http-client'

interface MockRequestOptions {
  method: HttpMethod
  body?: unknown
  signal?: AbortSignal
}

function parseBody<T>(schema: ZodType<T>, body: unknown): T {
  const result = schema.safeParse(body)
  if (!result.success) {
    throw new ApiError(
      result.error.issues[0]?.message ?? 'The request was invalid.',
      422,
      'validation_error',
    )
  }
  return result.data
}

function parsePositiveInteger(value: string | null, fallback: number): number {
  const parsed = Number.parseInt(value ?? '', 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

function parseStatus(value: string | null) {
  if (!value) return undefined
  const result = productStatusSchema.safeParse(value)
  if (!result.success) {
    throw new ApiError('Unknown product status.', 422, 'invalid_status')
  }
  return result.data
}

function decodeSegment(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export async function handleMockRequest<T>(
  path: string,
  schema: ZodType<T>,
  options: MockRequestOptions,
): Promise<T> {
  await mockDelay()

  if (options.signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError')
  }

  const url = new URL(path, 'https://mock.luxora.local')
  const segments = url.pathname.split('/').filter(Boolean)
  const method = options.method

  if (segments[0] !== 'admin') {
    throw new ApiError('Not found.', 404, 'not_found')
  }

  if (method === 'GET' && url.pathname === '/admin/dashboard/summary') {
    return schema.parse(getDashboardSummary())
  }

  if (url.pathname === '/admin/products' && method === 'GET') {
    const page = parsePositiveInteger(url.searchParams.get('page'), 1)
    const pageSize = parsePositiveInteger(url.searchParams.get('pageSize'), 8)
    const result = listProducts({
      query: url.searchParams.get('query') ?? undefined,
      collectionId: url.searchParams.get('collectionId') ?? undefined,
      status: parseStatus(url.searchParams.get('status')),
      page,
      pageSize,
    })
    return schema.parse(result)
  }

  if (url.pathname === '/admin/products' && method === 'POST') {
    const input = parseBody(productFormSchema, options.body)
    return schema.parse(createProduct(input))
  }

  if (segments[1] === 'products' && segments[2] && segments.length === 3) {
    const productId = decodeSegment(segments[2])
    if (method === 'GET') return schema.parse(getProduct(productId))
    if (method === 'PATCH') {
      const input = parseBody(productFormSchema, options.body)
      return schema.parse(updateProduct(productId, input))
    }
    if (method === 'DELETE') {
      deleteProduct(productId)
      return schema.parse({ success: true })
    }
  }

  if (
    segments[1] === 'products' &&
    segments[2] &&
    segments[3] === 'status' &&
    method === 'PATCH'
  ) {
    const productId = decodeSegment(segments[2])
    const input = parseBody(
      z.object({ status: productStatusSchema }),
      options.body,
    )
    return schema.parse(updateProductStatus(productId, input.status))
  }

  if (url.pathname === '/admin/collections' && method === 'GET') {
    return schema.parse(listCollections())
  }

  if (url.pathname === '/admin/collections' && method === 'POST') {
    const input = parseBody(collectionFormSchema, options.body)
    return schema.parse(createCollection(input))
  }

  if (url.pathname === '/admin/collections/reorder' && method === 'POST') {
    const input = parseBody(collectionReorderSchema, options.body)
    return schema.parse(reorderCollections(input.orderedIds))
  }

  if (
    segments[1] === 'collections' &&
    segments[2] &&
    segments[3] === 'products' &&
    method === 'POST'
  ) {
    const collectionId = decodeSegment(segments[2])
    const input = parseBody(assignProductsSchema, options.body)
    assignProductsToCollection(collectionId, input.productIds)
    return schema.parse({ success: true })
  }

  if (segments[1] === 'collections' && segments[2] && segments.length === 3) {
    const collectionId = decodeSegment(segments[2])
    if (method === 'PATCH') {
      const input = parseBody(collectionFormSchema, options.body)
      return schema.parse(updateCollection(collectionId, input))
    }
    if (method === 'DELETE') {
      deleteCollection(collectionId)
      return schema.parse({ success: true })
    }
  }

  if (url.pathname === '/admin/settings' && method === 'GET') {
    return schema.parse(getSettings())
  }

  if (url.pathname === '/admin/settings' && method === 'PUT') {
    const input = parseBody(storeSettingsFormSchema, options.body)
    return schema.parse(updateSettings(input))
  }

  if (url.pathname === '/admin/profile' && method === 'PATCH') {
    const input = parseBody(profileFormSchema, options.body)
    return schema.parse(updateAdminProfile(input))
  }

  if (url.pathname === '/admin/profile/password' && method === 'POST') {
    const input = parseBody(passwordUpdateInputSchema, options.body)
    changeAdminPassword(input.currentPassword, input.newPassword)
    return schema.parse({ success: true })
  }

  if (url.pathname === '/admin/auth/me' && method === 'GET') {
    return schema.parse(getAdminUser())
  }

  throw new ApiError('Not found.', 404, 'not_found')
}

export const mockSchemas = {
  adminUser: adminUserSchema,
  collection: collectionSchema,
  collectionList: z.array(collectionSchema),
  dashboardSummary: dashboardSummarySchema,
  mutationResult: mutationResultSchema,
  product: productSchema,
  productPage: paginatedSchema(productSchema),
  settings: storeSettingsSchema,
}
