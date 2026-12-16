import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  Layers,
  LogOut,
  Package,
  // ShoppingBag,
  Store,
  UserRound,
} from 'lucide-react'
import { Link, useNavigate, useRouterState } from '@tanstack/react-router'
import { Avatar } from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { IconButton } from '#/components/ui/icon-button'
import { Logo } from '#/components/ui/logo'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '#/components/ui/tooltip'
import { useToast } from '#/components/ui/toast'
import { useLogoutMutation } from '#/hooks/mutations/auth-mutations'
import { cn } from '#/lib/cn'
import { getErrorMessage } from '#/lib/get-error-message'
import type { AdminUser } from '#/types/admin'

type NavTo =
  | '/dashboard'
  | '/dashboard/products'
  | '/dashboard/collections'
  | '/dashboard/settings'
  | '/dashboard/profile'

interface NavItem {
  title: string
  to?: NavTo
  icon: LucideIcon
  exact?: boolean
  disabled?: boolean
}

interface NavGroup {
  label: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      {
        title: 'Dashboard',
        to: '/dashboard',
        icon: LayoutDashboard,
        exact: true,
      },
      { title: 'Products', to: '/dashboard/products', icon: Package },
      { title: 'Collections', to: '/dashboard/collections', icon: Layers },
      // { title: 'Orders', icon: ShoppingBag, disabled: true },
    ],
  },
  {
    label: 'Store',
    items: [
      { title: 'Store settings', to: '/dashboard/settings', icon: Store },
      { title: 'Profile', to: '/dashboard/profile', icon: UserRound },
    ],
  },
]

function isActive(pathname: string, item: NavItem): boolean {
  if (!item.to) return false
  if (item.exact) return pathname === item.to
  return pathname === item.to || pathname.startsWith(`${item.to}/`)
}

interface SidebarContentProps {
  user: AdminUser
  collapsed?: boolean
  showLogo?: boolean
  onNavigate?: () => void
  className?: string
}

export function SidebarContent({
  user,
  collapsed = false,
  showLogo = true,
  onNavigate,
  className,
}: SidebarContentProps) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const navigate = useNavigate()
  const { toast } = useToast()
  const logoutMutation = useLogoutMutation()

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        onNavigate?.()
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
    <div className={cn('flex h-full flex-col bg-sidebar', className)}>
      {showLogo ? (
        <div
          className={cn(
            'flex h-16 shrink-0 items-center border-b border-white/10',
            collapsed ? 'justify-center px-2' : 'px-5',
          )}
        >
          <Link
            to="/dashboard"
            onClick={onNavigate}
            aria-label="LUXORA Admin dashboard"
          >
            <Logo
              compact={collapsed}
              inverted
              className={collapsed ? undefined : undefined}
            />
          </Link>
        </div>
      ) : null}

      <nav
        aria-label="Main navigation"
        className="admin-scrollbar flex-1 overflow-y-auto px-3 py-5"
      >
        <div className="space-y-6">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p
                className={cn(
                  'mb-2 px-3 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-sidebar-muted/70',
                  collapsed && 'sr-only',
                )}
              >
                {group.label}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const active = isActive(pathname, item)
                  const Icon = item.icon

                  if (item.disabled) {
                    const content = (
                      <div
                        aria-disabled="true"
                        className={cn(
                          'flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-muted/60',
                          collapsed && 'justify-center px-0',
                        )}
                      >
                        <Icon aria-hidden="true" className="size-5 shrink-0" />
                        {collapsed ? null : (
                          <>
                            <span className="flex-1 truncate">
                              {item.title}
                            </span>
                            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.56rem] font-semibold uppercase tracking-[0.1em]">
                              Soon
                            </span>
                          </>
                        )}
                      </div>
                    )

                    return (
                      <li key={item.title}>
                        {collapsed ? (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div>{content}</div>
                            </TooltipTrigger>
                            <TooltipContent side="right">
                              Orders are coming soon
                            </TooltipContent>
                          </Tooltip>
                        ) : (
                          content
                        )}
                      </li>
                    )
                  }

                  if (!item.to) return null

                  const link = (
                    <Link
                      to={item.to}
                      onClick={onNavigate}
                      activeOptions={{ exact: item.exact }}
                      className={cn(
                        'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                        collapsed && 'justify-center px-0',
                        active
                          ? 'bg-sidebar-active text-white shadow-xs'
                          : 'text-sidebar-muted hover:bg-white/5 hover:text-sidebar-foreground',
                      )}
                    >
                      <Icon
                        aria-hidden="true"
                        className={cn(
                          'size-5 shrink-0',
                          active ? 'text-accent' : 'text-sidebar-muted',
                        )}
                      />
                      {collapsed ? null : (
                        <span className="truncate">{item.title}</span>
                      )}
                    </Link>
                  )

                  return (
                    <li key={item.title}>
                      {collapsed ? (
                        <Tooltip>
                          <TooltipTrigger asChild>{link}</TooltipTrigger>
                          <TooltipContent side="right">
                            {item.title}
                          </TooltipContent>
                        </Tooltip>
                      ) : (
                        link
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <div className="shrink-0 border-t border-white/10 p-3">
        <div
          className={cn(
            'flex items-center gap-3 rounded-lg p-2',
            collapsed && 'flex-col gap-2 p-0',
          )}
        >
          <Link
            to="/dashboard/profile"
            onClick={onNavigate}
            className={cn(
              'flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 transition-colors hover:bg-white/5',
              collapsed && 'flex-none',
            )}
          >
            <Avatar name={user.name} size="sm" />
            {collapsed ? null : (
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-sidebar-foreground">
                  {user.name}
                </span>
                <span className="block truncate text-xs text-sidebar-muted">
                  {user.email}
                </span>
              </span>
            )}
          </Link>
          <IconButton
            label="Sign out"
            variant="ghost"
            size="icon-sm"
            className="text-sidebar-muted hover:bg-white/10 hover:text-white"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
          >
            <LogOut aria-hidden="true" className="size-4" />
          </IconButton>
        </div>
        {collapsed ? null : (
          <Badge
            tone="outline"
            className="mt-3 w-full justify-center border-white/10 text-sidebar-muted"
          >
            LUXORA Admin
          </Badge>
        )}
      </div>
    </div>
  )
}

interface SidebarProps {
  user: AdminUser
  collapsed: boolean
}

export function Sidebar({ user, collapsed }: SidebarProps) {
  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 hidden border-r border-black/10 transition-[width] duration-300 lg:block',
        collapsed ? 'w-20' : 'w-64',
      )}
    >
      <SidebarContent user={user} collapsed={collapsed} />
    </aside>
  )
}
