import { LogOut, ShieldCheck } from 'lucide-react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { PageHeader } from '#/components/layout/page-header'
import { ChangePasswordForm } from '#/components/profile/change-password-form'
import { ProfileForm } from '#/components/profile/profile-form'
import { Avatar } from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { Skeleton } from '#/components/ui/skeleton'
import { useToast } from '#/components/ui/toast'
import { useLogoutMutation } from '#/hooks/mutations/auth-mutations'
import { useSessionQuery } from '#/hooks/queries/auth-queries'
import { formatDateTime } from '#/lib/format-date'
import { getErrorMessage } from '#/lib/get-error-message'

export const Route = createFileRoute('/dashboard/profile')({
  component: ProfilePage,
  staticData: { title: 'Profile' },
  head: () => ({ meta: [{ title: 'Profile · LUXORA Admin' }] }),
})

function ProfilePage() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const sessionQuery = useSessionQuery()
  const logoutMutation = useLogoutMutation()

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        toast({ title: 'Signed out', variant: 'info' })
        void navigate({ to: '/login', replace: true })
      },
      onError: (error) => {
        toast({
          title: 'Could not sign out',
          description: getErrorMessage(error),
          variant: 'error',
        })
      },
    })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Manage your admin account and sign-in details."
      />

      {sessionQuery.isPending ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-6">
            <Skeleton className="h-72 rounded-xl" />
            <Skeleton className="h-96 rounded-xl" />
          </div>
          <Skeleton className="h-80 rounded-xl" />
        </div>
      ) : sessionQuery.data ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-6">
            <ProfileForm user={sessionQuery.data.user} />
            <ChangePasswordForm />
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account</CardTitle>
                <CardDescription>
                  Your current admin session.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center gap-3">
                  <Avatar
                    name={sessionQuery.data.user.name}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink">
                      {sessionQuery.data.user.name}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {sessionQuery.data.user.email}
                    </p>
                    <Badge tone="primary" className="mt-1.5">
                      {sessionQuery.data.user.role === 'owner'
                        ? 'Owner'
                        : 'Admin'}
                    </Badge>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-background-deep/50 p-3">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <div>
                      <p className="text-xs font-semibold text-ink">
                        Session active
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-ink-muted">
                        Expires{' '}
                        {formatDateTime(sessionQuery.data.expiresAt)}
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full justify-start text-danger hover:border-danger hover:text-danger"
                  onClick={handleLogout}
                  disabled={logoutMutation.isPending}
                >
                  <LogOut aria-hidden="true" className="size-4" />
                  Sign out
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <Card className="p-6 text-center">
          <p className="text-sm text-ink-muted">
            Your session is no longer active. Sign in again to manage your
            profile.
          </p>
          <Button
            className="mt-4"
            onClick={() => void navigate({ to: '/login' })}
          >
            Go to sign in
          </Button>
        </Card>
      )}
    </div>
  )
}
