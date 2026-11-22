import { LogOut, Settings, UserRound } from 'lucide-react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Avatar } from '#/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu'
import { useToast } from '#/components/ui/toast'
import { useLogoutMutation } from '#/hooks/mutations/auth-mutations'
import { getErrorMessage } from '#/lib/get-error-message'
import type { AdminUser } from '#/types/admin'

interface ProfileMenuProps {
  user: AdminUser
}

export function ProfileMenu({ user }: ProfileMenuProps) {
  const navigate = useNavigate()
  const { toast } = useToast()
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
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open profile menu"
          className="rounded-full transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Avatar name={user.name} size="sm" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel>Signed in as</DropdownMenuLabel>
        <div className="px-3 pb-2">
          <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
          <p className="truncate text-xs text-ink-muted">{user.email}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/dashboard/profile">
            <UserRound aria-hidden="true" className="size-4" />
            Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/dashboard/settings">
            <Settings aria-hidden="true" className="size-4" />
            Store settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={handleLogout}
          disabled={logoutMutation.isPending}
          className="text-danger data-[highlighted]:bg-danger-soft"
        >
          <LogOut aria-hidden="true" className="size-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
