import {
  storeSettingsSchema,
} from '#/schemas/store-settings-schema'
import { apiRequest } from '#/services/http-client'
import { endpoints } from '#/services/endpoints'
import type {
  StoreSettings,
  StoreSettingsInput,
} from '#/types/store-settings'

export function fetchSettings(
  signal?: AbortSignal,
): Promise<StoreSettings> {
  return apiRequest(endpoints.settings, storeSettingsSchema, { signal })
}

export function updateSettings(
  input: StoreSettingsInput,
): Promise<StoreSettings> {
  return apiRequest(endpoints.settings, storeSettingsSchema, {
    method: 'PUT',
    body: input,
  })
}
