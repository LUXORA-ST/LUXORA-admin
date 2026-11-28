import { queryOptions, useQuery } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import { fetchSettings } from '#/services/settings-service'

export function settingsQueryOptions() {
  return queryOptions({
    queryKey: queryKeys.settings,
    queryFn: ({ signal }) => fetchSettings(signal),
    staleTime: 60_000,
  })
}

export function useSettingsQuery() {
  return useQuery(settingsQueryOptions())
}
