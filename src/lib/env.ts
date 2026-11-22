import { z } from 'zod'

const envSchema = z.object({
  VITE_API_MODE: z.enum(['mock', 'live']).optional(),
  VITE_API_BASE_URL: z.string().optional(),
  VITE_ADMIN_DEMO_EMAIL: z.string().optional(),
  VITE_ADMIN_DEMO_PASSWORD: z.string().optional(),
})

const parsed = envSchema.safeParse(import.meta.env)
const values = parsed.success ? parsed.data : {}
const baseUrl = values.VITE_API_BASE_URL?.trim().replace(/\/+$/, '') ?? ''

export const env = {
  apiMode: values.VITE_API_MODE ?? (baseUrl ? 'live' : 'mock'),
  apiBaseUrl: baseUrl,
  demoEmail: values.VITE_ADMIN_DEMO_EMAIL?.trim() || 'admin@luxora.ng',
  demoPassword: values.VITE_ADMIN_DEMO_PASSWORD || 'LuxoraAdmin2026!',
} as const
