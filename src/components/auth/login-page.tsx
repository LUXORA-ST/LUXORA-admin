import { AlertCircle } from 'lucide-react'
import { LoginBrandPanel } from '#/components/auth/login-brand-panel'
import { LoginForm } from '#/components/auth/login-form'
import { Logo } from '#/components/ui/logo'

interface LoginPageProps {
  redirectTo: string
  expired: boolean
}

export function LoginPage({ redirectTo, expired }: LoginPageProps) {
  return (
    <div className="min-h-dvh bg-background lg:grid lg:grid-cols-2">
      <LoginBrandPanel />

      <div className="flex min-h-dvh flex-col justify-center px-4 py-10 sm:px-6 lg:px-10 xl:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>

          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-accent">
            Welcome back
          </p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            Sign in to your console
          </h1>
          <p className="mt-3 text-sm leading-6 text-ink-muted">
            Use your LUXORA admin credentials to manage the storefront.
          </p>

          {expired ? (
            <div
              role="status"
              className="mt-6 flex items-start gap-2.5 rounded-lg border border-warning/25 bg-warning-soft px-3 py-2.5 text-sm text-warning"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
              />
              <span>Your session expired. Sign in again to continue.</span>
            </div>
          ) : null}

          <div className="mt-8">
            <LoginForm redirectTo={redirectTo} />
          </div>

          <p className="mt-8 text-center text-xs leading-5 text-ink-faint">
            LUXORA Admin is protected. Access is limited to authorised store
            owners and administrators.
          </p>
        </div>
      </div>
    </div>
  )
}
