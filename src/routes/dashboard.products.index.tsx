import { useEffect, useState } from 'react'
import { Package, Plus, Search, X } from 'lucide-react'
import {
  Link,
  createFileRoute,
  useNavigate,
} from '@tanstack/react-router'
import { z } from 'zod'
import { PageHeader } from '#/components/layout/page-header'
import { ProductsSkeleton } from '#/components/products/products-skeleton'
import { ProductsTable } from '#/components/products/products-table'
import { Button } from '#/components/ui/button'
import { Card } from '#/components/ui/card'
import { ConfirmDialog } from '#/components/ui/confirm-dialog'
import { EmptyState } from '#/components/ui/empty-state'
import { ErrorState } from '#/components/ui/error-state'
import { IconButton } from '#/components/ui/icon-button'
import { Input } from '#/components/ui/input'
import { Pagination } from '#/components/ui/pagination'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { useToast } from '#/components/ui/toast'
import { useCollectionsQuery } from '#/hooks/queries/collection-queries'
import { useProductsQuery } from '#/hooks/queries/product-queries'
import {
  useDeleteProductMutation,
  useUpdateProductStatusMutation,
} from '#/hooks/mutations/product-mutations'
import { useDebouncedValue } from '#/hooks/use-debounced-value'
import { getErrorMessage } from '#/lib/get-error-message'
import type { Product } from '#/types/product'

const PAGE_SIZE = 8

const productsSearchSchema = z.object({
  q: z.string().optional(),
  collection: z.string().optional(),
  status: z.enum(['active', 'inactive']).optional(),
  page: z.coerce.number().int().min(1).optional(),
})

type ProductsSearch = z.infer<typeof productsSearchSchema>

export const Route = createFileRoute('/dashboard/products/')({
  validateSearch: productsSearchSchema,
  component: ProductsPage,
  head: () => ({ meta: [{ title: 'Products · LUXORA Admin' }] }),
})

function ProductsPage() {
  const search = Route.useSearch()
  const navigate = useNavigate()
  const { toast } = useToast()
  const [searchInput, setSearchInput] = useState(search.q ?? '')
  const debouncedSearch = useDebouncedValue(searchInput, 350)
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)

  const productsQuery = useProductsQuery({
    query: search.q,
    collectionId: search.collection,
    status: search.status,
    page: search.page ?? 1,
    pageSize: PAGE_SIZE,
  })
  const collectionsQuery = useCollectionsQuery()
  const deleteMutation = useDeleteProductMutation()
  const statusMutation = useUpdateProductStatusMutation()

  useEffect(() => {
    setSearchInput(search.q ?? '')
  }, [search.q])

  useEffect(() => {
    const trimmed = debouncedSearch.trim()
    if (trimmed === (search.q ?? '')) return
    void navigate({
      to: '/dashboard/products',
      search: (previous) => ({
        ...previous,
        q: trimmed || undefined,
        page: 1,
      }),
      replace: true,
    })
  }, [debouncedSearch, search.q, navigate])

  const updateSearch = (patch: Partial<ProductsSearch>) => {
    void navigate({
      to: '/dashboard/products',
      search: (previous) => ({ ...previous, ...patch }),
      replace: true,
    })
  }

  const clearFilters = () => {
    setSearchInput('')
    void navigate({ to: '/dashboard/products', search: {}, replace: true })
  }

  const hasFilters = Boolean(search.q || search.collection || search.status)

  const handleToggleStatus = (product: Product) => {
    const status = product.status === 'active' ? 'inactive' : 'active'
    statusMutation.mutate(
      { productId: product.id, status },
      {
        onSuccess: () => {
          toast({
            title:
              status === 'active'
                ? 'Product activated'
                : 'Product deactivated',
            description: `${product.name} is now ${
              status === 'active' ? 'visible' : 'hidden'
            } on the storefront.`,
            variant: 'success',
          })
        },
        onError: (error) => {
          toast({
            title: 'Could not update product',
            description: getErrorMessage(error),
            variant: 'error',
          })
        },
      },
    )
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    const product = deleteTarget
    deleteMutation.mutate(product.id, {
      onSuccess: () => {
        setDeleteTarget(null)
        toast({
          title: 'Product deleted',
          description: `${product.name} has been removed.`,
          variant: 'success',
        })
      },
      onError: (error) => {
        toast({
          title: 'Could not delete product',
          description: getErrorMessage(error),
          variant: 'error',
        })
      },
    })
  }

  const pendingProductId = statusMutation.isPending
    ? statusMutation.variables.productId
    : undefined

  const products = productsQuery.data?.items ?? []
  const total = productsQuery.data?.total ?? 0
  const totalPages = productsQuery.data?.totalPages ?? 1
  const currentPage = productsQuery.data?.page ?? search.page ?? 1

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage every piece in the LUXORA catalogue, from pricing to storefront visibility."
        actions={
          <Button asChild>
            <Link to="/dashboard/products/new">
              <Plus aria-hidden="true" className="size-4" />
              Add product
            </Link>
          </Button>
        }
      />

      <Card className="overflow-hidden">
        <div className="border-b border-border p-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_12rem_10rem_auto]">
            <div className="relative sm:col-span-2 lg:col-span-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-faint"
              />
              <Input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search by product name"
                aria-label="Search products"
                className="pl-9 pr-9"
              />
              {searchInput ? (
                <IconButton
                  label="Clear search"
                  variant="ghost"
                  size="icon-sm"
                  className="absolute right-1 top-1/2 size-8 -translate-y-1/2"
                  onClick={() => setSearchInput('')}
                >
                  <X aria-hidden="true" className="size-3.5" />
                </IconButton>
              ) : null}
            </div>

            <Select
              value={search.collection ?? 'all'}
              onValueChange={(value) =>
                updateSearch({
                  collection: value === 'all' ? undefined : value,
                  page: 1,
                })
              }
            >
              <SelectTrigger aria-label="Filter by collection">
                <SelectValue placeholder="All collections" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All collections</SelectItem>
                {(collectionsQuery.data ?? []).map((collection) => (
                  <SelectItem key={collection.id} value={collection.id}>
                    {collection.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={search.status ?? 'all'}
              onValueChange={(value) =>
                updateSearch({
                  status:
                    value === 'all'
                      ? undefined
                      : (value as 'active' | 'inactive'),
                  page: 1,
                })
              }
            >
              <SelectTrigger aria-label="Filter by status">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center justify-between gap-2 sm:col-span-2 lg:col-span-1 lg:justify-end">
              <p className="text-xs text-ink-muted">
                {total.toLocaleString('en-NG')} product
                {total === 1 ? '' : 's'}
              </p>
              {hasFilters ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-ink-muted"
                >
                  <X aria-hidden="true" className="size-3.5" />
                  Clear
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        {productsQuery.isPending ? (
          <ProductsSkeleton />
        ) : productsQuery.isError ? (
          <div className="p-4 sm:p-6">
            <ErrorState
              className="border-0"
              title="Could not load products"
              message={getErrorMessage(productsQuery.error)}
              onRetry={() => void productsQuery.refetch()}
            />
          </div>
        ) : products.length === 0 ? (
          <div className="p-4 sm:p-6">
            <EmptyState
              icon={Package}
              title={hasFilters ? 'No matching products' : 'No products yet'}
              description={
                hasFilters
                  ? 'Try a different search term or clear the filters to see the full catalogue.'
                  : 'Add your first product to start building the LUXORA catalogue.'
              }
              action={
                hasFilters ? (
                  <Button variant="outline" onClick={clearFilters}>
                    Clear filters
                  </Button>
                ) : (
                  <Button asChild>
                    <Link to="/dashboard/products/new">
                      <Plus aria-hidden="true" className="size-4" />
                      Add product
                    </Link>
                  </Button>
                )
              }
              className="border-0 bg-transparent"
            />
          </div>
        ) : (
          <>
            <ProductsTable
              products={products}
              collections={collectionsQuery.data ?? []}
              onToggleStatus={handleToggleStatus}
              onDelete={setDeleteTarget}
              pendingProductId={pendingProductId}
            />
            {totalPages > 1 ? (
              <Pagination
                page={currentPage}
                totalPages={totalPages}
                total={total}
                pageSize={PAGE_SIZE}
                isLoading={productsQuery.isFetching}
                onPageChange={(page) =>
                  updateSearch({ page: page === 1 ? undefined : page })
                }
              />
            ) : null}
          </>
        )}
      </Card>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        title="Delete product?"
        description={
          deleteTarget
            ? `“${deleteTarget.name}” will be permanently removed from the catalogue. This cannot be undone.`
            : ''
        }
        confirmLabel="Delete product"
        onConfirm={handleDelete}
        loading={deleteMutation.isPending}
      />
    </div>
  )
}
