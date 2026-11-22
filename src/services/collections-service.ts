import { z } from 'zod'
import { collectionSchema } from '#/schemas/collection-schema'
import { mutationResultSchema } from '#/schemas/pagination-schema'
import { apiRequest } from '#/services/http-client'
import { endpoints } from '#/services/endpoints'
import type { Collection, CollectionInput } from '#/types/collection'

const collectionListSchema = z.array(collectionSchema)

export function fetchCollections(
  signal?: AbortSignal,
): Promise<Collection[]> {
  return apiRequest(endpoints.collections, collectionListSchema, { signal })
}

export function createCollection(input: CollectionInput): Promise<Collection> {
  return apiRequest(endpoints.collections, collectionSchema, {
    method: 'POST',
    body: input,
  })
}

export function updateCollection(
  collectionId: string,
  input: CollectionInput,
): Promise<Collection> {
  return apiRequest(endpoints.collection(collectionId), collectionSchema, {
    method: 'PATCH',
    body: input,
  })
}

export function deleteCollection(
  collectionId: string,
): Promise<{ success: true }> {
  return apiRequest(endpoints.collection(collectionId), mutationResultSchema, {
    method: 'DELETE',
  })
}

export function reorderCollections(
  orderedIds: string[],
): Promise<Collection[]> {
  return apiRequest(endpoints.collectionReorder, collectionListSchema, {
    method: 'POST',
    body: { orderedIds },
  })
}

export function assignProductsToCollection(
  collectionId: string,
  productIds: string[],
): Promise<{ success: true }> {
  return apiRequest(
    endpoints.collectionProducts(collectionId),
    mutationResultSchema,
    {
      method: 'POST',
      body: { productIds },
    },
  )
}
