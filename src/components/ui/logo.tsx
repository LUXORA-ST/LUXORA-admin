import { cn } from '#/lib/cn'

interface LogoProps {
  compact?: boolean
  inverted?: boolean
  showAdmin?: boolean
  className?: string
}

export function Logo({
  compact = false,
  inverted = false,
  showAdmin = true,
  className,
}: LogoProps) {
  if (compact) {
    return (
      <img
        src="/brand/luxora-mark.svg"
        alt="LUXORA"
        className={cn('size-9 rounded-lg', className)}
      />
    )
  }

  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        className={cn(
          'font-display text-2xl leading-none tracking-[0.18em]',
          inverted ? 'text-white' : 'text-primary',
        )}
      >
        LUXORA
      </span>
      {showAdmin ? (
        <span
          className={cn(
            'rounded-full px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.12em]',
            inverted
              ? 'bg-white/10 text-accent'
              : 'bg-primary/10 text-primary',
          )}
        >
          Admin
        </span>
      ) : null}
    </span>
  )
}
