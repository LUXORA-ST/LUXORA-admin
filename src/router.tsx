import {
  MutationCache,
  QueryCache,
  QueryClient,
} from '@tanstack/react-query'
import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query'
import { RouteError } from '#/components/errors/route-error'
import { RouteNotFound } from '#/components/errors/route-not-found'
import { ApiError } from '#/services/api-error'
import { routeTree } from './routeTree.gen'

function handleAuthError(error: unknown): void {
  if (typeof window === 'undefined') return
  if (!(error instanceof ApiError) || error.status !== 401) return
  if (window.location.pathname === '/login') return
  window.location.assign('/login?expired=1')
}

export function getRouter() {
  const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError: handleAuthError }),
    mutationCache: new MutationCache({ onError: handleAuthError }),
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  })

  const router = createTanStackRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: RouteError,
    defaultNotFoundComponent: RouteNotFound,
  })

  setupRouterSsrQueryIntegration({ router, queryClient })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
