import type { z } from 'zod'
import type {
  productFormSchema,
  productImageSchema,
  productSchema,
  productStatusSchema,
} from '#/schemas/product-schema'

export type ProductImage = z.infer<typeof productImageSchema>
export type ProductStatus = z.infer<typeof productStatusSchema>
export type Product = z.infer<typeof productSchema>
export type ProductFormValues = z.infer<typeof productFormSchema>
export type ProductInput = ProductFormValues

export interface ProductListParams {
  query?: string
  collectionId?: string
  status?: ProductStatus
  page?: number
  pageSize?: number
}
