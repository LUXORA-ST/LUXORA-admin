import {
  ChevronDown,
  ChevronUp,
  PackagePlus,
  Pencil,
  Trash2,
} from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Card, CardContent } from '#/components/ui/card'
import { IconButton } from '#/components/ui/icon-button'
import { Switch } from '#/components/ui/switch'
import { formatCollectionMonth } from '#/lib/format-collection-month'
import { getContrastTextColor } from '#/lib/get-contrast-text-color'
import type { Collection } from '#/types/collection'

interface CollectionCardProps {
  collection: Collection
  productCount: number
  isFirst: boolean
  isLast: boolean
  isUpdating: boolean
  onEdit: () => void
  onAssign: () => void
  onDelete: () => void
  onMoveUp: () => void
  onMoveDown: () => void
  onToggleActive: (isActive: boolean) => void
}

export function CollectionCard({
  collection,
  productCount,
  isFirst,
  isLast,
  isUpdating,
  onEdit,
  onAssign,
  onDelete,
  onMoveUp,
  onMoveDown,
  onToggleActive,
}: CollectionCardProps) {
  const textColor = getContrastTextColor(collection.backgroundColor)

  return (
    <Card className="flex flex-col overflow-hidden">
      <div
        className="relative p-5"
        style={{ backgroundColor: collection.backgroundColor }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p
              className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] opacity-70"
              style={{ color: textColor }}
            >
              {formatCollectionMonth(collection.month, collection.year)}
            </p>
            <h3
              className="mt-1 font-display text-2xl leading-tight"
              style={{ color: textColor }}
            >
              {collection.title}
            </h3>
          </div>
          <span
            className="shrink-0 rounded-full border border-current/30 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.08em]"
            style={{ color: textColor }}
          >
            {collection.isActive ? 'Active' : 'Hidden'}
          </span>
        </div>
        <p
          className="mt-2 line-clamp-2 text-sm leading-6 opacity-75"
          style={{ color: textColor }}
        >
          {collection.description || 'No description yet.'}
        </p>
      </div>

      <CardContent className="flex flex-1 flex-col gap-4 p-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-background-deep/60 p-3">
            <p className="font-display text-xl leading-none text-ink">
              {productCount}
            </p>
            <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Products
            </p>
          </div>
          <div className="rounded-lg bg-background-deep/60 p-3">
            <p className="font-display text-xl leading-none text-ink">
              {collection.displayOrder}
            </p>
            <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Display order
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-lg border border-border p-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">Visible</p>
            <p className="mt-0.5 text-xs leading-5 text-ink-muted">
              {collection.isActive
                ? 'Shown on the storefront.'
                : 'Hidden from shoppers.'}
            </p>
          </div>
          <Switch
            checked={collection.isActive}
            onCheckedChange={onToggleActive}
            aria-label={`Toggle ${collection.title} visibility`}
            disabled={isUpdating}
          />
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={onEdit}>
            <Pencil aria-hidden="true" className="size-3.5" />
            Edit
          </Button>
          <Button variant="outline" size="sm" onClick={onAssign}>
            <PackagePlus aria-hidden="true" className="size-3.5" />
            Assign
          </Button>
          <div className="ml-auto flex items-center gap-0.5">
            <IconButton
              label={`Move ${collection.title} up`}
              variant="ghost"
              size="icon-sm"
              onClick={onMoveUp}
              disabled={isFirst || isUpdating}
            >
              <ChevronUp aria-hidden="true" className="size-4" />
            </IconButton>
            <IconButton
              label={`Move ${collection.title} down`}
              variant="ghost"
              size="icon-sm"
              onClick={onMoveDown}
              disabled={isLast || isUpdating}
            >
              <ChevronDown aria-hidden="true" className="size-4" />
            </IconButton>
            <IconButton
              label={`Delete ${collection.title}`}
              variant="ghost"
              size="icon-sm"
              className="text-danger hover:bg-danger-soft"
              onClick={onDelete}
              disabled={productCount > 0 || isUpdating}
              title={
                productCount > 0
                  ? 'Move products out before deleting this collection.'
                  : undefined
              }
            >
              <Trash2 aria-hidden="true" className="size-4" />
            </IconButton>
          </div>
        </div>

        {productCount > 0 ? (
          <p className="text-[0.68rem] leading-5 text-ink-faint">
            Move products out of this collection before deleting it.
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}
