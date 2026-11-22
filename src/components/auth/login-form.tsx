import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useNavigate } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import { FormField } from '#/components/ui/form-field'
import { IconButton } from '#/components/ui/icon-button'
import { Input } from '#/components/ui/input'
import { Spinner } from '#/components/ui/spinner'
import { useLoginMutation } from '#/hooks/mutations/auth-mutations'
import { env } from '#/lib/env'
import { getErrorMessage } from '#/lib/get-error-message'
import { loginSchema } from '#/schemas/auth-schema'
import type { LoginInput } from '#/types/admin'

interface LoginFormProps {
  redirectTo: string
}

export function LoginForm({ redirectTo }: LoginFormProps) {
  const navigate = useNavigate()
  const loginMutation = useLoginMutation()
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: env.apiMode === 'mock' ? env.demoEmail : '',
      password: env.apiMode === 'mock' ? env.demoPassword : '',
    },
  })

  const onSubmit = (values: LoginInput) => {
    loginMutation.mutate(values, {
      onSuccess: () => {
        void navigate({ href: redirectTo, replace: true })
      },
    })
  }

  const fillDemoCredentials = () => {
    form.setValue('email', env.demoEmail, { shouldValidate: true })
    form.setValue('password', env.demoPassword, { shouldValidate: true })
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
    >
      <FormField
        label="Email address"
        htmlFor="email"
        error={form.formState.errors.email?.message}
        required
      >
        <Input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@luxora.ng"
          aria-invalid={Boolean(form.formState.errors.email)}
          aria-describedby={
            form.formState.errors.email ? 'email-error' : undefined
          }
          {...form.register('email')}
        />
      </FormField>

      <FormField
        label="Password"
        htmlFor="password"
        error={form.formState.errors.password?.message}
        required
      >
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Enter your password"
            className="pr-11"
            aria-invalid={Boolean(form.formState.errors.password)}
            aria-describedby={
              form.formState.errors.password ? 'password-error' : undefined
            }
            {...form.register('password')}
          />
          <IconButton
            label={showPassword ? 'Hide password' : 'Show password'}
            variant="ghost"
            size="icon-sm"
            className="absolute right-1 top-1/2 -translate-y-1/2 text-ink-muted"
            onClick={() => setShowPassword((current) => !current)}
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="size-4" />
            ) : (
              <Eye aria-hidden="true" className="size-4" />
            )}
          </IconButton>
        </div>
      </FormField>

      {loginMutation.error ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-danger/25 bg-danger-soft px-3 py-2.5 text-sm text-danger"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
          />
          <span>{getErrorMessage(loginMutation.error)}</span>
        </div>
      ) : null}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={loginMutation.isPending}
      >
        {loginMutation.isPending ? (
          <>
            <Spinner label="Signing in" />
            Signing in
          </>
        ) : (
          <>
            Sign in
            <LockKeyhole aria-hidden="true" className="size-4" />
          </>
        )}
      </Button>

      {env.apiMode === 'mock' ? (
        <div className="rounded-lg border border-dashed border-border bg-background-deep/60 p-3.5">
          <p className="text-xs font-semibold text-ink">Demo access</p>
          <p className="mt-1.5 text-xs leading-5 text-ink-muted">
            Email: <span className="text-ink">{env.demoEmail}</span>
            <br />
            Password: <span className="text-ink">{env.demoPassword}</span>
          </p>
          <Button
            type="button"
            variant="link"
            size="sm"
            className="mt-1 h-auto px-0 py-0 text-xs"
            onClick={fillDemoCredentials}
          >
            Fill demo credentials
          </Button>
        </div>
      ) : null}
    </form>
  )
}
