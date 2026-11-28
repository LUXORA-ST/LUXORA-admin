import type { ErrorComponentProps } from '@tanstack/react-router'
import { AlertCircle } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import { Logo } from '#/components/ui/logo'
import { getErrorMessage } from '#/lib/get-error-message'

export function RouteError({ error, reset }: ErrorComponentProps) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 text-center shadow-soft sm:p-10">
        <div className="flex justify-center">
          <Logo />
        </div>
        <span className="mx-auto mt-8 flex size-14 items-center justify-center rounded-full bg-danger-soft text-danger">
          <AlertCircle aria-hidden="true" className="size-6" />
        </span>
        <h1 className="mt-5 font-display text-3xl text-ink">
          This page could not load
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          {getErrorMessage(error, 'Please try again in a moment.')}
        </p>
        <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button onClick={reset}>Try again</Button>
          <Button asChild variant="outline">
            <Link to="/dashboard">Back to dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
