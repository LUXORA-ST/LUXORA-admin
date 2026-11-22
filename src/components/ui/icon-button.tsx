import type { ReactNode } from 'react'
import { Button } from '#/components/ui/button'
import type { ButtonProps } from '#/components/ui/button'
import { cn } from '#/lib/cn'

interface IconButtonProps extends Omit<ButtonProps, 'children'> {
  label: string
  children: ReactNode
}

export function IconButton({
  label,
  children,
  className,
  variant = 'ghost',
  size = 'icon',
  ...props
}: IconButtonProps) {
  return (
    <Button
      aria-label={label}
      size={size}
      variant={variant}
      className={cn('rounded-lg', className)}
      {...props}
    >
      {children}
    </Button>
  )
}
