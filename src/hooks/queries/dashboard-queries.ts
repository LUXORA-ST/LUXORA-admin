import { queryOptions, useQuery } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import { fetchDashboardSummary } from '#/services/dashboard-service'

export function dashboardSummaryQueryOptions() {
  return queryOptions({
    queryKey: queryKeys.dashboard,
    queryFn: ({ signal }) => fetchDashboardSummary(signal),
    staleTime: 15_000,
  })
}

export function useDashboardSummaryQuery() {
  return useQuery(dashboardSummaryQueryOptions())
}
