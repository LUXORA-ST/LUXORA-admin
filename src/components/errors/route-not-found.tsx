import { SearchX } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import { Logo } from '#/components/ui/logo'

export function RouteNotFound() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 text-center shadow-soft sm:p-10">
        <div className="flex justify-center">
          <Logo />
        </div>
        <span className="mx-auto mt-8 flex size-14 items-center justify-center rounded-full bg-background-deep text-primary">
          <SearchX aria-hidden="true" className="size-6" />
        </span>
        <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-accent">
          Page not found
        </p>
        <h1 className="mt-2 font-display text-3xl text-ink">
          This page has wandered off
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          The page you are looking for may have moved, or the link may be out of
          date.
        </p>
        <Button asChild className="mt-7">
          <Link to="/dashboard">Return to dashboard</Link>
        </Button>
      </div>
    </div>
  )
}
