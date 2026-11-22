import type { ComponentProps } from 'react'
import { cn } from '#/lib/cn'

export function Table({ className, ...props }: ComponentProps<'table'>) {
  return (
    <div className="admin-scrollbar w-full overflow-x-auto">
      <table
        className={cn('w-full min-w-[44rem] caption-bottom text-sm', className)}
        {...props}
      />
    </div>
  )
}

export function TableHeader({ className, ...props }: ComponentProps<'thead'>) {
  return (
    <thead
      className={cn('border-b border-border bg-surface-muted/80', className)}
      {...props}
    />
  )
}

export function TableBody({ className, ...props }: ComponentProps<'tbody'>) {
  return <tbody className={cn('divide-y divide-border', className)} {...props} />
}

export function TableRow({ className, ...props }: ComponentProps<'tr'>) {
  return (
    <tr
      className={cn(
        'transition-colors hover:bg-background-deep/40 data-[state=selected]:bg-background-deep',
        className,
      )}
      {...props}
    />
  )
}

export function TableHead({ className, ...props }: ComponentProps<'th'>) {
  return (
    <th
      className={cn(
        'h-11 whitespace-nowrap px-4 text-left align-middle text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-ink-muted',
        className,
      )}
      {...props}
    />
  )
}

export function TableCell({ className, ...props }: ComponentProps<'td'>) {
  return (
    <td
      className={cn('px-4 py-3 align-middle text-sm text-ink', className)}
      {...props}
    />
  )
}
