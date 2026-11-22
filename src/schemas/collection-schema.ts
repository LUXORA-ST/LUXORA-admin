import { z } from 'zod'

export const collectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  backgroundColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2000),
  displayOrder: z.number().int().min(0),
  isActive: z.boolean(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
})

export const collectionFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Enter a collection title.')
    .max(80, 'Keep the title under 80 characters.'),
  description: z
    .string()
    .trim()
    .max(300, 'Keep the description under 300 characters.'),
  month: z
    .number()
    .int('Choose a month.')
    .min(1, 'Choose a month.')
    .max(12, 'Choose a month.'),
  year: z
    .number()
    .int('Use a whole year.')
    .min(2000, 'Choose a valid year.')
    .max(2100, 'Choose a valid year.'),
  backgroundColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, 'Choose a valid colour.'),
  displayOrder: z
    .number()
    .int('Use a whole number.')
    .min(0, 'Display order cannot be negative.'),
  isActive: z.boolean(),
})

export const collectionReorderSchema = z.object({
  orderedIds: z.array(z.string().min(1)).min(1),
})

export const assignProductsSchema = z.object({
  productIds: z.array(z.string().min(1)),
})
