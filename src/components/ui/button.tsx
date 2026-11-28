import type { ButtonHTMLAttributes } from 'react'
import { Slot } from 'radix-ui'
import { cn } from '#/lib/cn'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'accent'
  | 'link'

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-strong shadow-xs disabled:hover:bg-primary',
  secondary:
    'bg-secondary text-ink hover:bg-secondary-soft disabled:hover:bg-secondary',
  outline:
    'border border-border-strong bg-surface text-ink hover:border-primary hover:text-primary',
  ghost: 'bg-transparent text-ink hover:bg-background-deep',
  danger:
    'bg-danger text-white hover:bg-danger/90 disabled:hover:bg-danger',
  accent:
    'bg-accent text-ink hover:bg-accent-soft disabled:hover:bg-accent',
  link: 'bg-transparent text-primary underline-offset-4 hover:underline',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-sm',
  icon: 'size-10 p-0',
  'icon-sm': 'size-9 p-0',
}

export function Button({
  asChild = false,
  variant = 'primary',
  size = 'md',
  className,
  type,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : 'button'

  return (
    <Component
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-sans font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...(asChild ? {} : { type: type ?? 'button' })}
      {...props}
    />
  )
}
