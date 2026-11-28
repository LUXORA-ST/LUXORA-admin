import { createRootRouteWithContext } from '@tanstack/react-router'
import { RootDocument } from '#/components/layout/root-document'
import type { RouterContext } from '#/types/router'
import appCss from '../styles.css?url'

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
      { title: 'LUXORA Admin' },
      {
        name: 'description',
        content:
          'The LUXORA administration console for managing products, collections and store settings.',
      },
      { name: 'theme-color', content: '#4B2C3B' },
      { name: 'robots', content: 'noindex, nofollow' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    ],
  }),
  shellComponent: RootDocument,
})
