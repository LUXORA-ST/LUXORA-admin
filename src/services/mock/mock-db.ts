import {
  getCollectionSelectionStatus,
  getCurrentCollection,
} from '#/lib/collection-window'
import { ApiError } from '#/services/api-error'
import { demoCredentials, mockAdminUser } from '#/services/mock/mock-admin'
import { mockCollections } from '#/services/mock/mock-collections'
import { mockProducts } from '#/services/mock/mock-products'
import { mockSettings } from '#/services/mock/mock-settings'
import type { AdminUser, ProfileFormValues } from '#/types/admin'
import type { Collection, CollectionInput } from '#/types/collection'
import type { DashboardSummary } from '#/types/dashboard'
import type { Paginated } from '#/types/pagination'
import type {
  Product,
  ProductInput,
  ProductListParams,
  ProductStatus,
} from '#/types/product'
import type { StoreSettings, StoreSettingsInput } from '#/types/store-settings'

let products: Product[] = [...mockProducts]
let collections: Collection[] = mockCollections.map((collection) => ({
  ...collection,
  selectedAt: collection.selectedAt ?? null,
}))

const seededCollection = [...collections]
  .filter((collection) => collection.isActive)
  .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
  .at(0)

if (seededCollection) seededCollection.selectedAt = new Date().toISOString()

let settings: StoreSettings = {
  ...mockSettings,
  socials: { ...mockSettings.socials },
  delivery: { ...mockSettings.delivery },
}
let adminUser: AdminUser = { ...mockAdminUser }
let adminPassword = demoCredentials.password

function now(): string {
  return new Date().toISOString()
}

function createId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`
}

function paginate<T>(items: T[], page: number, pageSize: number): Paginated<T> {
  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const safePage = Math.min(Math.max(page, 1), totalPages)
  const start = (safePage - 1) * pageSize

  return {
    items: items.slice(start, start + pageSize),
    total,
    page: safePage,
    pageSize,
    totalPages,
  }
}

function findProduct(productId: string): Product {
  const product = products.find((item) => item.id === productId)
  if (!product) {
    throw new ApiError('Product not found.', 404, 'product_not_found')
  }
  return product
}

function findCollection(collectionId: string): Collection {
  const collection = collections.find((item) => item.id === collectionId)
  if (!collection) {
    throw new ApiError('Collection not found.', 404, 'collection_not_found')
  }
  return collection
}

export function listProducts(params: ProductListParams): Paginated<Product> {
  const page = params.page ?? 1
  const pageSize = params.pageSize ?? 8
  const query = params.query?.trim().toLowerCase() ?? ''

  const filtered = products
    .filter((product) => {
      if (
        query &&
        !product.name.toLowerCase().includes(query) &&
        !product.description.toLowerCase().includes(query)
      ) {
        return false
      }
      if (params.collectionId && product.collectionId !== params.collectionId) {
        return false
      }
      if (params.status && product.status !== params.status) return false
      return true
    })
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))

  return paginate(filtered, page, pageSize)
}

export function getProduct(productId: string): Product {
  return { ...findProduct(productId) }
}

export function createProduct(input: ProductInput): Product {
  const currentCollection = getCurrentCollection(collections)
  if (!currentCollection) {
    throw new ApiError(
      'Select a collection before adding products.',
      409,
      'collection_window_closed',
    )
  }

  const timestamp = now()
  const product: Product = {
    ...input,
    collectionId: currentCollection.id,
    id: createId('product'),
    createdAt: timestamp,
    updatedAt: timestamp,
  }
  products = [product, ...products]
  return { ...product }
}

export function updateProduct(productId: string, input: ProductInput): Product {
  const existing = findProduct(productId)
  const updated: Product = {
    ...existing,
    ...input,
    collectionId: existing.collectionId,
    updatedAt: now(),
  }
  products = products.map((product) =>
    product.id === productId ? updated : product,
  )
  return { ...updated }
}

export function deleteProduct(productId: string): void {
  findProduct(productId)
  products = products.filter((product) => product.id !== productId)
}

export function updateProductStatus(
  productId: string,
  status: ProductStatus,
): Product {
  const existing = findProduct(productId)
  const updated: Product = { ...existing, status, updatedAt: now() }
  products = products.map((product) =>
    product.id === productId ? updated : product,
  )
  return { ...updated }
}

export function listCollections(): Collection[] {
  return [...collections].sort(
    (left, right) =>
      left.displayOrder - right.displayOrder ||
      left.title.localeCompare(right.title),
  )
}

export function createCollection(input: CollectionInput): Collection {
  const timestamp = now()
  const selection = getCollectionSelectionStatus(collections)
  const collection: Collection = {
    ...input,
    description: input.description.trim() || undefined,
    selectedAt: selection.isOpen ? timestamp : null,
    id: createId('collection'),
    createdAt: timestamp,
    updatedAt: timestamp,
  }
  collections = [...collections, collection]
  return { ...collection }
}

export function updateCollection(
  collectionId: string,
  input: CollectionInput,
): Collection {
  const existing = findCollection(collectionId)
  const updated: Collection = {
    ...existing,
    ...input,
    description: input.description.trim() || undefined,
    updatedAt: now(),
  }
  collections = collections.map((collection) =>
    collection.id === collectionId ? updated : collection,
  )
  return { ...updated }
}

export function deleteCollection(collectionId: string): void {
  findCollection(collectionId)
  const currentCollection = getCurrentCollection(collections)
  if (currentCollection?.id === collectionId) {
    throw new ApiError(
      'The current collection cannot be deleted.',
      409,
      'collection_is_current',
    )
  }
  const assigned = products.filter(
    (product) => product.collectionId === collectionId,
  )
  if (assigned.length > 0) {
    throw new ApiError(
      'Move products out of this collection before deleting it.',
      409,
      'collection_not_empty',
    )
  }
  collections = collections.filter(
    (collection) => collection.id !== collectionId,
  )
}

export function selectCollection(collectionId: string): Collection {
  const existing = findCollection(collectionId)
  const selection = getCollectionSelectionStatus(collections)
  if (!selection.isOpen) {
    throw new ApiError(
      'The current collection window is still open.',
      409,
      'collection_window_open',
    )
  }

  const timestamp = now()
  const updated: Collection = {
    ...existing,
    selectedAt: timestamp,
    isActive: true,
    updatedAt: timestamp,
  }
  collections = collections.map((collection) =>
    collection.id === collectionId ? updated : collection,
  )
  return { ...updated }
}

export function reorderCollections(orderedIds: string[]): Collection[] {
  const positions = new Map(orderedIds.map((id, index) => [id, index + 1]))
  collections = collections.map((collection) => {
    const nextOrder = positions.get(collection.id)
    return nextOrder === undefined
      ? collection
      : { ...collection, displayOrder: nextOrder, updatedAt: now() }
  })
  return listCollections()
}

export function getSettings(): StoreSettings {
  return {
    ...settings,
    socials: { ...settings.socials },
    delivery: { ...settings.delivery },
  }
}

export function updateSettings(input: StoreSettingsInput): StoreSettings {
  const normalize = (value: string): string | null => {
    const trimmed = value.trim()
    return trimmed ? trimmed : null
  }

  settings = {
    storeName: input.storeName.trim(),
    tagline: input.tagline.trim(),
    description: input.description.trim(),
    logoUrl: input.logoUrl,
    whatsappNumber: normalize(input.whatsappNumber),
    email: normalize(input.email),
    phone: normalize(input.phone),
    address: normalize(input.address),
    socials: {
      instagram: normalize(input.socials.instagram),
      facebook: normalize(input.socials.facebook),
      tiktok: normalize(input.socials.tiktok),
    },
    delivery: {
      heading: input.delivery.heading.trim(),
      description: input.delivery.description.trim(),
    },
  }

  return getSettings()
}

export function getDashboardSummary(): DashboardSummary {
  const recentProducts = [...products]
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .slice(0, 5)

  return {
    totalProducts: products.length,
    activeProducts: products.filter((product) => product.status === 'active')
      .length,
    inactiveProducts: products.filter(
      (product) => product.status === 'inactive',
    ).length,
    totalCollections: collections.length,
    activeCollections: collections.filter((collection) => collection.isActive)
      .length,
    recentProducts,
  }
}

export function getAdminUser(): AdminUser {
  return { ...adminUser }
}

export function updateAdminProfile(input: ProfileFormValues): AdminUser {
  adminUser = {
    ...adminUser,
    name: input.name.trim(),
    email: input.email.trim(),
  }
  return { ...adminUser }
}

export function changeAdminPassword(
  currentPassword: string,
  newPassword: string,
): void {
  if (currentPassword !== adminPassword) {
    throw new ApiError(
      'Your current password is incorrect.',
      400,
      'invalid_password',
    )
  }
  adminPassword = newPassword
}
