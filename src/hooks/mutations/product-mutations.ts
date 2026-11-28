import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import {
  createProduct,
  deleteProduct,
  updateProduct,
  updateProductStatus,
} from '#/services/products-service'
import type { ProductInput, ProductStatus } from '#/types/product'

export function useCreateProductMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.products.all,
      })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard })
    },
  })
}

export function useUpdateProductMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      productId,
      input,
    }: {
      productId: string
      input: ProductInput
    }) => updateProduct(productId, input),
    onSuccess: (product) => {
      queryClient.setQueryData(
        queryKeys.products.detail(product.id),
        product,
      )
      void queryClient.invalidateQueries({
        queryKey: queryKeys.products.all,
      })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard })
    },
  })
}

export function useDeleteProductMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: (_result, productId) => {
      queryClient.removeQueries({
        queryKey: queryKeys.products.detail(productId),
      })
      void queryClient.invalidateQueries({
        queryKey: queryKeys.products.all,
      })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard })
    },
  })
}

export function useUpdateProductStatusMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      productId,
      status,
    }: {
      productId: string
      status: ProductStatus
    }) => updateProductStatus(productId, status),
    onSuccess: (product) => {
      queryClient.setQueryData(
        queryKeys.products.detail(product.id),
        product,
      )
      void queryClient.invalidateQueries({
        queryKey: queryKeys.products.all,
      })
      void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard })
    },
  })
}
