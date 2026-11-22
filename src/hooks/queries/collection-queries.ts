import { queryOptions, useQuery } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import { fetchCollections } from '#/services/collections-service'

export function collectionsQueryOptions() {
  return queryOptions({
    queryKey: queryKeys.collections.all,
    queryFn: ({ signal }) => fetchCollections(signal),
    staleTime: 30_000,
  })
}

export function useCollectionsQuery() {
  return useQuery(collectionsQueryOptions())
}
