import { z } from 'zod'

const urlPattern = /^https?:\/\/.+/i
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const storeSettingsSchema = z.object({
  storeName: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string(),
  logoUrl: z.string().nullable(),
  whatsappNumber: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  address: z.string().nullable(),
  socials: z.object({
    instagram: z.string().nullable(),
    facebook: z.string().nullable(),
    tiktok: z.string().nullable(),
  }),
  delivery: z.object({
    heading: z.string().min(1),
    description: z.string().min(1),
  }),
})

export const storeSettingsFormSchema = z.object({
  storeName: z
    .string()
    .trim()
    .min(1, 'Enter the store name.')
    .max(80, 'Keep the store name under 80 characters.'),
  tagline: z
    .string()
    .trim()
    .min(1, 'Enter a store tagline.')
    .max(120, 'Keep the tagline under 120 characters.'),
  description: z
    .string()
    .trim()
    .min(1, 'Add a store description.')
    .max(600, 'Keep the description under 600 characters.'),
  logoUrl: z.string().nullable(),
  whatsappNumber: z
    .string()
    .trim()
    .refine(
      (value) => value === '' || /^\+?[0-9\s()-]{7,20}$/.test(value),
      'Enter a valid phone number.',
    ),
  email: z
    .string()
    .trim()
    .refine(
      (value) => value === '' || emailPattern.test(value),
      'Enter a valid email address.',
    ),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => value === '' || /^\+?[0-9\s()-]{7,20}$/.test(value),
      'Enter a valid phone number.',
    ),
  address: z.string().trim().max(200, 'Keep the address under 200 characters.'),
  socials: z.object({
    instagram: z
      .string()
      .trim()
      .refine(
        (value) => value === '' || urlPattern.test(value),
        'Enter a valid URL.',
      ),
    facebook: z
      .string()
      .trim()
      .refine(
        (value) => value === '' || urlPattern.test(value),
        'Enter a valid URL.',
      ),
    tiktok: z
      .string()
      .trim()
      .refine(
        (value) => value === '' || urlPattern.test(value),
        'Enter a valid URL.',
      ),
  }),
  delivery: z.object({
    heading: z
      .string()
      .trim()
      .min(1, 'Enter a delivery heading.')
      .max(120, 'Keep the heading under 120 characters.'),
    description: z
      .string()
      .trim()
      .min(1, 'Add delivery information.')
      .max(600, 'Keep the delivery information under 600 characters.'),
  }),
})
