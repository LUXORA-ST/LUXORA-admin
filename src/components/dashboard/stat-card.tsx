import type { LucideIcon } from 'lucide-react'
import { Card } from '#/components/ui/card'
import { cn } from '#/lib/cn'

type StatTone = 'primary' | 'success' | 'warning' | 'accent'

const toneClasses: Record<StatTone, string> = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  accent: 'bg-accent-soft text-ink',
}

interface StatCardProps {
  label: string
  value: number
  helper: string
  icon: LucideIcon
  tone?: StatTone
}

export function StatCard({
  label,
  value,
  helper,
  icon: Icon,
  tone = 'primary',
}: StatCardProps) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            {label}
          </p>
          <p className="mt-2 font-display text-3xl leading-none text-ink">
            {value.toLocaleString('en-NG')}
          </p>
        </div>
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-lg',
            toneClasses[tone],
          )}
        >
          <Icon aria-hidden="true" className="size-5" />
        </span>
      </div>
      <p className="mt-3 text-xs leading-5 text-ink-muted">{helper}</p>
    </Card>
  )
}
