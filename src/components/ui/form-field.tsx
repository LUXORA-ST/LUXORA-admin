import type { ReactNode } from 'react'
import { Label } from '#/components/ui/label'
import { cn } from '#/lib/cn'

interface FormFieldProps {
  label: string
  htmlFor: string
  description?: string
  error?: string
  required?: boolean
  children: ReactNode
  className?: string
}

export function FormField({
  label,
  htmlFor,
  description,
  error,
  required = false,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={htmlFor}>
          {label}
          {required ? (
            <span aria-hidden="true" className="ml-1 text-danger">
              *
            </span>
          ) : null}
        </Label>
      </div>
      {children}
      {description ? (
        <p id={`${htmlFor}-description`} className="text-xs leading-5 text-ink-muted">
          {description}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="text-xs font-medium leading-5 text-danger"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}
