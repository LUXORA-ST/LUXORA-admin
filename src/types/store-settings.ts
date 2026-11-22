import type { z } from 'zod'
import type {
  storeSettingsFormSchema,
  storeSettingsSchema,
} from '#/schemas/store-settings-schema'

export type StoreSettings = z.infer<typeof storeSettingsSchema>
export type StoreSettingsFormValues = z.infer<typeof storeSettingsFormSchema>
export type StoreSettingsInput = StoreSettingsFormValues
