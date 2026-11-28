import type { ProductListParams } from '#/types/product'

export const queryKeys = {
  session: ['admin-session'] as const,
  dashboard: ['admin-dashboard'] as const,
  settings: ['admin-settings'] as const,
  products: {
    all: ['admin-products'] as const,
    list: (params: ProductListParams) =>
      ['admin-products', 'list', params] as const,
    detail: (productId: string) =>
      ['admin-products', 'detail', productId] as const,
  },
  collections: {
    all: ['admin-collections'] as const,
  },
} as const
