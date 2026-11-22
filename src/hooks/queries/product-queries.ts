import {
  keepPreviousData,
  queryOptions,
  useQuery,
} from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import { fetchProduct, fetchProducts } from '#/services/products-service'
import type { ProductListParams } from '#/types/product'

export function productsQueryOptions(params: ProductListParams) {
  return queryOptions({
    queryKey: queryKeys.products.list(params),
    queryFn: ({ signal }) => fetchProducts(params, signal),
    placeholderData: keepPreviousData,
    staleTime: 15_000,
  })
}

export function productQueryOptions(productId: string) {
  return queryOptions({
    queryKey: queryKeys.products.detail(productId),
    queryFn: ({ signal }) => fetchProduct(productId, signal),
    enabled: productId.length > 0,
    staleTime: 30_000,
  })
}

export function useProductsQuery(params: ProductListParams) {
  return useQuery(productsQueryOptions(params))
}

export function useProductQuery(productId: string) {
  return useQuery(productQueryOptions(productId))
}
