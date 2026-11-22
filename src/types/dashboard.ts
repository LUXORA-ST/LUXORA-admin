import type { z } from 'zod'
import type { dashboardSummarySchema } from '#/schemas/dashboard-schema'

export type DashboardSummary = z.infer<typeof dashboardSummarySchema>
