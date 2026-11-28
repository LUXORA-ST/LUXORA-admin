import { dashboardSummarySchema } from '#/schemas/dashboard-schema'
import { apiRequest } from '#/services/http-client'
import { endpoints } from '#/services/endpoints'
import type { DashboardSummary } from '#/types/dashboard'

export function fetchDashboardSummary(
  signal?: AbortSignal,
): Promise<DashboardSummary> {
  return apiRequest(endpoints.dashboard, dashboardSummarySchema, { signal })
}
