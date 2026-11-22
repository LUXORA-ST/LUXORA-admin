export const endpoints = {
  auth: {
    login: '/admin/auth/login',
    me: '/admin/auth/me',
    logout: '/admin/auth/logout',
  },
  dashboard: '/admin/dashboard/summary',
  products: '/admin/products',
  product: (productId: string) =>
    `/admin/products/${encodeURIComponent(productId)}`,
  productStatus: (productId: string) =>
    `/admin/products/${encodeURIComponent(productId)}/status`,
  collections: '/admin/collections',
  collection: (collectionId: string) =>
    `/admin/collections/${encodeURIComponent(collectionId)}`,
  collectionReorder: '/admin/collections/reorder',
  collectionProducts: (collectionId: string) =>
    `/admin/collections/${encodeURIComponent(collectionId)}/products`,
  settings: '/admin/settings',
  profile: '/admin/profile',
  password: '/admin/profile/password',
} as const
