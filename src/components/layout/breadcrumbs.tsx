import { ChevronRight, LayoutDashboard } from 'lucide-react'
import { Link, useRouterState } from '@tanstack/react-router'

interface Crumb {
  title: string
  pathname: string
}

interface StaticDataWithTitle {
  title?: string
}

function getTitle(staticData: unknown): string | undefined {
  if (!staticData || typeof staticData !== 'object') return undefined
  const title = (staticData as StaticDataWithTitle).title
  return typeof title === 'string' && title.length > 0 ? title : undefined
}

export function Breadcrumbs() {
  const matches = useRouterState({ select: (state) => state.matches })

  const crumbs: Crumb[] = matches.flatMap((match) => {
    const title = getTitle(match.staticData)
    if (!title) return []
    return [{ title, pathname: match.pathname }]
  })

  const current = crumbs.at(-1)

  return (
    <div className="min-w-0">
      <nav aria-label="Breadcrumb" className="hidden sm:block">
        <ol className="flex items-center gap-1.5 text-sm">
          <li>
            <Link
              to="/dashboard"
              aria-label="Dashboard"
              className="flex items-center text-ink-muted transition-colors hover:text-primary"
            >
              <LayoutDashboard aria-hidden="true" className="size-4" />
            </Link>
          </li>
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1
            return (
              <li key={`${crumb.pathname}-${crumb.title}`} className="flex items-center gap-1.5">
                <ChevronRight
                  aria-hidden="true"
                  className="size-3.5 text-ink-faint"
                />
                {isLast ? (
                  <span aria-current="page" className="font-semibold text-ink">
                    {crumb.title}
                  </span>
                ) : (
                  <Link
                    to={crumb.pathname}
                    className="text-ink-muted transition-colors hover:text-primary"
                  >
                    {crumb.title}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
      <p className="truncate text-sm font-semibold text-ink sm:hidden">
        {current?.title ?? 'Dashboard'}
      </p>
    </div>
  )
}
