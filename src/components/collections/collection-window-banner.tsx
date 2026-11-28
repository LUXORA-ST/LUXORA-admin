import { CalendarCheck, CalendarClock } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { formatDateTime } from '#/lib/format-date'
import { formatWindowRemaining } from '#/lib/collection-window'
import type { CollectionSelectionStatus } from '#/lib/collection-window'

interface CollectionWindowBannerProps {
  status: CollectionSelectionStatus
}

export function CollectionWindowBanner({
  status,
}: CollectionWindowBannerProps) {
  const currentCollection = status.currentCollection

  if (currentCollection && status.nextSelectionAt) {
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-success/25 bg-success-soft px-4 py-3 text-sm text-ink sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
            <CalendarCheck aria-hidden="true" className="size-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-semibold text-ink">Collection window open</p>
              <Badge tone="success">
                {formatWindowRemaining(status.window.msRemaining)}
              </Badge>
            </div>
            <p className="mt-1 text-xs leading-5 text-ink-muted">
              New products are being added to{' '}
              <span className="font-semibold text-ink">
                {currentCollection.title}
              </span>{' '}
              until {formatDateTime(status.nextSelectionAt.toISOString())}.
            </p>
          </div>
        </div>
        <p className="max-w-xs text-xs leading-5 text-ink-muted sm:text-right">
          Every product uploaded during this period stays in this collection.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-warning/25 bg-warning-soft px-4 py-3 text-sm text-ink sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning">
          <CalendarClock aria-hidden="true" className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-ink">Selection is open</p>
          <p className="mt-1 text-xs leading-5 text-ink-muted">
            The two-week window has ended. Select an existing collection or
            create a new one to start the next cycle.
          </p>
        </div>
      </div>
      <p className="max-w-xs text-xs leading-5 text-ink-muted sm:text-right">
        Product uploads stay blocked until a collection is selected.
      </p>
    </div>
  )
}
