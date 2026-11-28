import { ArrowRight, Package } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { ProductStatusBadge } from '#/components/products/product-status-badge'
import { ProductThumb } from '#/components/products/product-thumb'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { EmptyState } from '#/components/ui/empty-state'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'
import { formatDate } from '#/lib/format-date'
import { formatNaira } from '#/lib/format-currency'
import type { Collection } from '#/types/collection'
import type { Product } from '#/types/product'

interface RecentProductsProps {
  products: Product[]
  collections: Collection[]
}

export function RecentProducts({ products, collections }: RecentProductsProps) {
  const collectionNames = new Map(
    collections.map((collection) => [collection.id, collection.title]),
  )

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-4">
        <div>
          <CardTitle>Recently added</CardTitle>
          <p className="mt-1 text-sm text-ink-muted">
            The latest pieces in your catalogue.
          </p>
        </div>
        <Button asChild variant="ghost" size="sm" className="shrink-0">
          <Link to="/dashboard/products">
            View all
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="p-0 sm:p-0">
        {products.length === 0 ? (
          <div className="p-5 sm:p-6">
            <EmptyState
              icon={Package}
              title="No products yet"
              description="Add your first product to start building the LUXORA catalogue."
              action={
                <Button asChild>
                  <Link to="/dashboard/products/new">Add product</Link>
                </Button>
              }
              className="border-0 bg-transparent py-8"
            />
          </div>
        ) : (
          <>
            <div className="hidden md:block">
              <Table className="min-w-full">
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Collection</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Added</TableHead>
                    <TableHead>
                      <span className="sr-only">Open</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <ProductThumb
                            src={product.images[0]?.url}
                            alt={product.name}
                          />
                          <div className="min-w-0">
                            <Link
                              to="/dashboard/products/$productId"
                              params={{ productId: product.id }}
                              className="block truncate font-semibold text-ink hover:text-primary"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-0.5 line-clamp-1 text-xs text-ink-muted">
                              {product.description}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-ink-muted">
                        {collectionNames.get(product.collectionId) ?? '—'}
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatNaira(product.salePrice)}
                      </TableCell>
                      <TableCell>
                        <ProductStatusBadge status={product.status} />
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-ink-muted">
                        {formatDate(product.createdAt)}
                      </TableCell>
                      <TableCell>
                        <Button asChild variant="ghost" size="icon-sm">
                          <Link
                            to="/dashboard/products/$productId"
                            params={{ productId: product.id }}
                            aria-label={`Edit ${product.name}`}
                          >
                            <ArrowRight
                              aria-hidden="true"
                              className="size-4"
                            />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="divide-y divide-border md:hidden">
              {products.map((product) => (
                <Link
                  key={product.id}
                  to="/dashboard/products/$productId"
                  params={{ productId: product.id }}
                  className="flex items-start gap-3 p-4 transition-colors hover:bg-background-deep/40"
                >
                  <ProductThumb
                    src={product.images[0]?.url}
                    alt={product.name}
                    className="size-16"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">
                      {product.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-ink-muted">
                      {collectionNames.get(product.collectionId) ?? '—'}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-sm font-semibold text-ink">
                        {formatNaira(product.salePrice)}
                      </span>
                      <ProductStatusBadge status={product.status} />
                    </div>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-ink-faint"
                  />
                </Link>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
