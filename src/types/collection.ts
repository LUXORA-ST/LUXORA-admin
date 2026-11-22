import type { z } from 'zod'
import type {
  assignProductsSchema,
  collectionFormSchema,
  collectionSchema,
} from '#/schemas/collection-schema'

export type Collection = z.infer<typeof collectionSchema>
export type CollectionFormValues = z.infer<typeof collectionFormSchema>
export type CollectionInput = CollectionFormValues
export type AssignProductsInput = z.infer<typeof assignProductsSchema>
