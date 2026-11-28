import type { ComponentProps } from 'react'
import { cn } from '#/lib/cn'

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return (
    <label
      className={cn('text-sm font-semibold leading-5 text-ink', className)}
      {...props}
    />
  )
}
