import { useEffect, useState } from 'react'
import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { MobileSidebar } from '#/components/layout/mobile-sidebar'
import { Sidebar } from '#/components/layout/sidebar'
import { SkipLink } from '#/components/layout/skip-link'
import { Topbar } from '#/components/layout/topbar'
import { sessionQueryOptions } from '#/hooks/queries/auth-queries'
import { cn } from '#/lib/cn'

const COLLAPSE_KEY = 'luxora-admin-sidebar-collapsed'

export const Route = createFileRoute('/dashboard')({
  beforeLoad: async ({ context, location }) => {
    const session = await context.queryClient.ensureQueryData(
      sessionQueryOptions(),
    )
    if (!session) {
      throw redirect({
        to: '/login',
        search: { redirect: location.href },
      })
    }
    return { session }
  },
  component: DashboardLayout,
  staticData: { title: 'Dashboard' },
})

function DashboardLayout() {
  const { session } = Route.useRouteContext()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setCollapsed(window.localStorage.getItem(COLLAPSE_KEY) === '1')
  }, [])

  const toggleCollapse = () => {
    setCollapsed((current) => {
      const next = !current
      window.localStorage.setItem(COLLAPSE_KEY, next ? '1' : '0')
      return next
    })
  }

  return (
    <div className="min-h-dvh bg-background">
      <SkipLink />
      <Sidebar user={session.user} collapsed={collapsed} />
      <MobileSidebar
        user={session.user}
        open={mobileOpen}
        onOpenChange={setMobileOpen}
      />
      <div
        className={cn(
          'flex min-h-dvh flex-col transition-[padding] duration-300 lg:pl-64',
          collapsed && 'lg:pl-20',
        )}
      >
        <Topbar
          user={session.user}
          collapsed={collapsed}
          onToggleCollapse={toggleCollapse}
          onOpenMobileNav={() => setMobileOpen(true)}
        />
        <main
          id="main-content"
          className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
        >
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
