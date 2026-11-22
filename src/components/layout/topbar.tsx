import { Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { Breadcrumbs } from '#/components/layout/breadcrumbs'
import { NotificationsPopover } from '#/components/layout/notifications-popover'
import { ProfileMenu } from '#/components/layout/profile-menu'
import { ThemeToggle } from '#/components/layout/theme-toggle'
import { IconButton } from '#/components/ui/icon-button'
import { env } from '#/lib/env'
import type { AdminUser } from '#/types/admin'

interface TopbarProps {
  user: AdminUser
  collapsed: boolean
  onToggleCollapse: () => void
  onOpenMobileNav: () => void
}

export function Topbar({
  user,
  collapsed,
  onToggleCollapse,
  onOpenMobileNav,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b border-border bg-background/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <IconButton
        label="Open menu"
        variant="ghost"
        size="icon-sm"
        className="lg:hidden"
        onClick={onOpenMobileNav}
      >
        <Menu aria-hidden="true" className="size-5" />
      </IconButton>

      <IconButton
        label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        variant="ghost"
        size="icon-sm"
        className="hidden lg:inline-flex"
        onClick={onToggleCollapse}
      >
        {collapsed ? (
          <PanelLeftOpen aria-hidden="true" className="size-5" />
        ) : (
          <PanelLeftClose aria-hidden="true" className="size-5" />
        )}
      </IconButton>

      <div className="min-w-0 flex-1">
        <Breadcrumbs />
      </div>

      <div className="flex items-center gap-0.5 sm:gap-1">
        {env.apiMode === 'mock' ? (
          <span className="mr-1 hidden rounded-full bg-accent-soft px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-ink sm:inline-flex">
            Demo data
          </span>
        ) : null}
        <NotificationsPopover />
        <ThemeToggle />
        <span aria-hidden="true" className="mx-1 h-6 w-px bg-border" />
        <ProfileMenu user={user} />
      </div>
    </header>
  )
}
