import { z } from 'zod'
import { createFileRoute, redirect } from '@tanstack/react-router'
import { LoginPage } from '#/components/auth/login-page'
import { sessionQueryOptions } from '#/hooks/queries/auth-queries'

const loginSearchSchema = z.object({
  redirect: z.string().optional(),
  expired: z.literal('1').optional(),
})

function getSafeRedirect(value: string | undefined): string {
  if (!value) return '/dashboard'
  if (!value.startsWith('/') || value.startsWith('//')) return '/dashboard'
  if (value.startsWith('/login')) return '/dashboard'
  return value
}

export const Route = createFileRoute('/login')({
  validateSearch: loginSearchSchema,
  beforeLoad: async ({ context, search }) => {
    const session = await context.queryClient.ensureQueryData(
      sessionQueryOptions(),
    )
    if (session) {
      throw redirect({ href: getSafeRedirect(search.redirect) })
    }
  },
  component: LoginRoute,
  head: () => ({
    meta: [{ title: 'Sign in · LUXORA Admin' }],
  }),
})

function LoginRoute() {
  const search = Route.useSearch()
  return (
    <LoginPage
      redirectTo={getSafeRedirect(search.redirect)}
      expired={search.expired === '1'}
    />
  )
}
