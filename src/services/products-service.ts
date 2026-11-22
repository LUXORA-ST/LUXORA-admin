import {
  mutationResultSchema,
  paginatedSchema,
} from '#/schemas/pagination-schema'
import { productSchema } from '#/schemas/product-schema'
import { apiRequest } from '#/services/http-client'
import { endpoints } from '#/services/endpoints'
import type { Paginated } from '#/types/pagination'
import type {
  Product,
  ProductInput,
  ProductListParams,
  ProductStatus,
} from '#/types/product'

const productPageSchema = paginatedSchema(productSchema)

export function fetchProducts(
  params: ProductListParams = {},
  signal?: AbortSignal,
): Promise<Paginated<Product>> {
  return apiRequest(endpoints.products, productPageSchema, {
    signal,
    query: {
      query: params.query,
      collectionId: params.collectionId,
      status: params.status,
      page: params.page ?? 1,
      pageSize: params.pageSize ?? 8,
    },
  })
}

export function fetchProduct(
  productId: string,
  signal?: AbortSignal,
): Promise<Product> {
  return apiRequest(endpoints.product(productId), productSchema, { signal })
}

export function createProduct(input: ProductInput): Promise<Product> {
  return apiRequest(endpoints.products, productSchema, {
    method: 'POST',
    body: input,
  })
}

export function updateProduct(
  productId: string,
  input: ProductInput,
): Promise<Product> {
  return apiRequest(endpoints.product(productId), productSchema, {
    method: 'PATCH',
    body: input,
  })
}

export function deleteProduct(
  productId: string,
): Promise<{ success: true }> {
  return apiRequest(endpoints.product(productId), mutationResultSchema, {
    method: 'DELETE',
  })
}

export function updateProductStatus(
  productId: string,
  status: ProductStatus,
): Promise<Product> {
  return apiRequest(endpoints.productStatus(productId), productSchema, {
    method: 'PATCH',
    body: { status },
  })
}


