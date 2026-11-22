import { z } from 'zod'

export const productStatusSchema = z.enum(['active', 'inactive'])

export const productImageSchema = z.object({
  id: z.string().min(1),
  url: z.string().min(1),
  alt: z.string().min(1),
})

export const productSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string(),
  salePrice: z.number().int().nonnegative(),
  originalPrice: z.number().int().nonnegative(),
  images: z.array(productImageSchema).min(1).max(3),
  status: productStatusSchema,
  collectionId: z.string().min(1),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
})

export const productFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Enter a product name.')
      .max(120, 'Keep the name under 120 characters.'),
    description: z
      .string()
      .trim()
      .min(10, 'Add a short product description.')
      .max(2000, 'Keep the description under 2000 characters.'),
    salePrice: z
      .number()
      .int('Use a whole naira amount.')
      .positive('Enter a valid sale price.'),
    originalPrice: z
      .number()
      .int('Use a whole naira amount.')
      .positive('Enter a valid original price.'),
    collectionId: z.string().min(1, 'Choose a collection.'),
    status: productStatusSchema,
    images: z
      .array(productImageSchema)
      .min(1, 'Add at least one image.')
      .max(3, 'You can add up to three images.'),
  })
  .refine((data) => data.originalPrice >= data.salePrice, {
    path: ['originalPrice'],
    message: 'Original price cannot be lower than the sale price.',
  })
