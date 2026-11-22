import { AlertCircle } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/cn'

interface ErrorStateProps {
  title?: string
  message: string
  onRetry?: () => void
  retryLabel?: string
  className?: string
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  retryLabel = 'Try again',
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-border bg-surface px-5 py-12 text-center sm:px-6',
        className,
      )}
    >
      <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-danger-soft text-danger">
        <AlertCircle aria-hidden="true" className="size-5" />
      </span>
      <h3 className="font-display text-xl text-ink sm:text-2xl">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-ink-muted">{message}</p>
      {onRetry ? (
        <Button className="mt-5" size="sm" onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </div>
  )
}
