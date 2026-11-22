import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import {
  assignProductsToCollection,
  createCollection,
  deleteCollection,
  reorderCollections,
  updateCollection,
} from '#/services/collections-service'
import type { CollectionInput } from '#/types/collection'

function useInvalidateCollections() {
  const queryClient = useQueryClient()
  return () => {
    void queryClient.invalidateQueries({
      queryKey: queryKeys.collections.all,
    })
    void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard })
  }
}

export function useCreateCollectionMutation() {
  const invalidate = useInvalidateCollections()
  return useMutation({
    mutationFn: createCollection,
    onSuccess: () => invalidate(),
  })
}

export function useUpdateCollectionMutation() {
  const invalidate = useInvalidateCollections()
  return useMutation({
    mutationFn: ({
      collectionId,
      input,
    }: {
      collectionId: string
      input: CollectionInput
    }) => updateCollection(collectionId, input),
    onSuccess: () => invalidate(),
  })
}

export function useDeleteCollectionMutation() {
  const queryClient = useQueryClient()
  const invalidate = useInvalidateCollections()
  return useMutation({
    mutationFn: deleteCollection,
    onSuccess: () => {
      invalidate()
      void queryClient.invalidateQueries({
        queryKey: queryKeys.products.all,
      })
    },
  })
}

export function useReorderCollectionsMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: reorderCollections,
    onSuccess: (collections) => {
      queryClient.setQueryData(queryKeys.collections.all, collections)
      void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard })
    },
  })
}

export function useAssignProductsMutation() {
  const queryClient = useQueryClient()
  const invalidate = useInvalidateCollections()
  return useMutation({
    mutationFn: ({
      collectionId,
      productIds,
    }: {
      collectionId: string
      productIds: string[]
    }) => assignProductsToCollection(collectionId, productIds),
    onSuccess: () => {
      invalidate()
      void queryClient.invalidateQueries({
        queryKey: queryKeys.products.all,
      })
    },
  })
}
