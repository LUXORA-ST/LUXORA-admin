import { queryOptions, useQuery } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import { fetchSession } from '#/services/auth-service'

export function sessionQueryOptions() {
  return queryOptions({
    queryKey: queryKeys.session,
    queryFn: ({ signal }) => fetchSession(signal),
    staleTime: 0,
    retry: false,
  })
}

export function useSessionQuery() {
  return useQuery(sessionQueryOptions())
}
