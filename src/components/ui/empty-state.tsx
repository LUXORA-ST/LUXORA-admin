import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '#/lib/cn'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
  className?: string
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-5 py-12 text-center sm:px-6 sm:py-16',
        className,
      )}
    >
      <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-background-deep text-primary">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <h3 className="font-display text-xl text-ink sm:text-2xl">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-ink-muted">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}
