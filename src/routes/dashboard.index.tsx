import {
  CheckCircle2,
  EyeOff,
  Layers,
  MessageCircle,
  Package,
  Plus,
  Settings,
  ShoppingBag,
} from 'lucide-react'
import { Link, createFileRoute, getRouteApi } from '@tanstack/react-router'
import { DashboardSkeleton } from '#/components/dashboard/dashboard-skeleton'
import { RecentProducts } from '#/components/dashboard/recent-products'
import { StatCard } from '#/components/dashboard/stat-card'
import { PageHeader } from '#/components/layout/page-header'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { ErrorState } from '#/components/ui/error-state'
import { useCollectionsQuery } from '#/hooks/queries/collection-queries'
import { useDashboardSummaryQuery } from '#/hooks/queries/dashboard-queries'
import { getErrorMessage } from '#/lib/get-error-message'

const dashboardRoute = getRouteApi('/dashboard')

export const Route = createFileRoute('/dashboard/')({
  component: DashboardOverview,
  head: () => ({ meta: [{ title: 'Dashboard · LUXORA Admin' }] }),
})

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

const todayFormatter = new Intl.DateTimeFormat('en-NG', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function DashboardOverview() {
  const { session } = dashboardRoute.useRouteContext()
  const summaryQuery = useDashboardSummaryQuery()
  const collectionsQuery = useCollectionsQuery()
  const summary = summaryQuery.data
  const firstName = session.user.name.split(' ')[0] ?? session.user.name

  const activeRatio =
    summary && summary.totalProducts > 0
      ? Math.round((summary.activeProducts / summary.totalProducts) * 100)
      : 0

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={todayFormatter.format(new Date())}
        title={`${getGreeting()}, ${firstName}`}
        description="A quick look at the pieces and collections shaping the LUXORA storefront."
        actions={
          <>
            <Button asChild>
              <Link to="/dashboard/products/new">
                <Plus aria-hidden="true" className="size-4" />
                Add product
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/dashboard/collections" search={{ create: '1' }}>
                <Layers aria-hidden="true" className="size-4" />
                New collection
              </Link>
            </Button>
          </>
        }
      />

      {summaryQuery.isPending ? (
        <DashboardSkeleton />
      ) : summaryQuery.isError ? (
        <ErrorState
          title="Could not load your dashboard"
          message={getErrorMessage(summaryQuery.error)}
          onRetry={() => void summaryQuery.refetch()}
        />
      ) : summary ? (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total products"
              value={summary.totalProducts}
              helper="Everything in your catalogue."
              icon={Package}
              tone="primary"
            />
            <StatCard
              label="Active products"
              value={summary.activeProducts}
              helper="Visible on the storefront."
              icon={CheckCircle2}
              tone="success"
            />
            <StatCard
              label="Inactive products"
              value={summary.inactiveProducts}
              helper="Hidden from shoppers for now."
              icon={EyeOff}
              tone="warning"
            />
            <StatCard
              label="Collections"
              value={summary.totalCollections}
              helper={`${summary.activeCollections} active edits.`}
              icon={Layers}
              tone="accent"
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <RecentProducts
              products={summary.recentProducts}
              collections={collectionsQuery.data ?? []}
            />

            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Quick actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 pt-0">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Link to="/dashboard/products/new">
                      <Plus aria-hidden="true" className="size-4" />
                      Add a product
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Link to="/dashboard/collections" search={{ create: '1' }}>
                      <Layers aria-hidden="true" className="size-4" />
                      Create a collection
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Link to="/dashboard/settings">
                      <Settings aria-hidden="true" className="size-4" />
                      Store settings
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Store snapshot</CardTitle>
                  <CardDescription>
                    A simple view of what is live.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink-muted">
                      Active products
                    </span>
                    <span className="font-semibold text-ink">
                      {summary.activeProducts} of {summary.totalProducts}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Active products"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={activeRatio}
                    className="mt-2 h-2 overflow-hidden rounded-full bg-background-deep"
                  >
                    <div
                      className="h-full rounded-full bg-success transition-[width] duration-500"
                      style={{ width: `${activeRatio}%` }}
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-background-deep/70 p-3 text-center">
                      <p className="font-display text-2xl leading-none text-ink">
                        {summary.activeCollections}
                      </p>
                      <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                        Active collections
                      </p>
                    </div>
                    <div className="rounded-lg bg-background-deep/70 p-3 text-center">
                      <p className="font-display text-2xl leading-none text-ink">
                        {summary.totalCollections}
                      </p>
                      <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                        Total collections
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-[0.68rem] leading-5 text-ink-faint">
                    Product and collection counts only. Revenue is not tracked
                    in this console.
                  </p>
                </CardContent>
              </Card>

              {/* <Card className="border-dashed">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                      <MessageCircle
                        aria-hidden="true"
                        className="size-4"
                      />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-lg text-ink">
                          Orders stay on WhatsApp
                        </h3>
                        <Badge tone="neutral">Soon</Badge>
                      </div>
                      <p className="mt-1.5 text-xs leading-5 text-ink-muted">
                        Customers confirm orders through WhatsApp. Order
                        management will appear here in a future update.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-lg bg-background-deep/60 px-3 py-2 text-xs text-ink-muted">
                    <ShoppingBag aria-hidden="true" className="size-3.5" />
                    No paid order data is shown.
                  </div>
                </CardContent>
              </Card> */}
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}
