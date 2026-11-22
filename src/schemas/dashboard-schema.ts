import { z } from 'zod'
import { productSchema } from '#/schemas/product-schema'

export const dashboardSummarySchema = z.object({
  totalProducts: z.number().int().nonnegative(),
  activeProducts: z.number().int().nonnegative(),
  inactiveProducts: z.number().int().nonnegative(),
  totalCollections: z.number().int().nonnegative(),
  activeCollections: z.number().int().nonnegative(),
  recentProducts: z.array(productSchema),
})
