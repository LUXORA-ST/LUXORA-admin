import { ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { ProductActionsMenu } from '#/components/products/product-actions-menu'
import { ProductStatusBadge } from '#/components/products/product-status-badge'
import { ProductThumb } from '#/components/products/product-thumb'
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

interface ProductsTableProps {
  products: Product[]
  collections: Collection[]
  onToggleStatus: (product: Product) => void
  onDelete: (product: Product) => void
  pendingProductId?: string
}

function PriceCell({ product }: { product: Product }) {
  return (
    <div>
      <p className="font-semibold text-ink">{formatNaira(product.salePrice)}</p>
      {product.originalPrice > product.salePrice ? (
        <p className="text-xs text-ink-faint line-through">
          {formatNaira(product.originalPrice)}
        </p>
      ) : null}
    </div>
  )
}

export function ProductsTable({
  products,
  collections,
  onToggleStatus,
  onDelete,
  pendingProductId,
}: ProductsTableProps) {
  const collectionNames = new Map(
    collections.map((collection) => [collection.id, collection.title]),
  )

  return (
    <>
      <div className="hidden md:block">
        <Table className="min-w-full">
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Collection</TableHead>
              <TableHead>Sale price</TableHead>
              <TableHead>Original</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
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
                      className="h-14 w-12"
                    />
                    <div className="min-w-0">
                      <Link
                        to="/dashboard/products/$productId"
                        params={{ productId: product.id }}
                        className="block truncate font-semibold text-ink hover:text-primary"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 line-clamp-1 max-w-xs text-xs text-ink-muted">
                        {product.description}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-ink-muted">
                  {collectionNames.get(product.collectionId) ?? '—'}
                </TableCell>
                <TableCell>
                  <PriceCell product={product} />
                </TableCell>
                <TableCell className="whitespace-nowrap text-ink-muted">
                  {formatNaira(product.originalPrice)}
                </TableCell>
                <TableCell>
                  <ProductStatusBadge status={product.status} />
                </TableCell>
                <TableCell className="whitespace-nowrap text-ink-muted">
                  {formatDate(product.createdAt)}
                </TableCell>
                <TableCell className="text-right">
                  <ProductActionsMenu
                    product={product}
                    onToggleStatus={onToggleStatus}
                    onDelete={onDelete}
                    isUpdating={pendingProductId === product.id}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="divide-y divide-border md:hidden">
        {products.map((product) => (
          <div key={product.id} className="p-4">
            <div className="flex items-start gap-3">
              <Link
                to="/dashboard/products/$productId"
                params={{ productId: product.id }}
                className="shrink-0"
              >
                <ProductThumb
                  src={product.images[0]?.url}
                  alt={product.name}
                  className="h-20 w-16"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to="/dashboard/products/$productId"
                    params={{ productId: product.id }}
                    className="min-w-0 font-semibold text-ink hover:text-primary"
                  >
                    <span className="line-clamp-2">{product.name}</span>
                  </Link>
                  <ProductActionsMenu
                    product={product}
                    onToggleStatus={onToggleStatus}
                    onDelete={onDelete}
                    isUpdating={pendingProductId === product.id}
                  />
                </div>
                <p className="mt-1 truncate text-xs text-ink-muted">
                  {collectionNames.get(product.collectionId) ?? '—'}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-ink">
                    {formatNaira(product.salePrice)}
                  </span>
                  {product.originalPrice > product.salePrice ? (
                    <span className="text-xs text-ink-faint line-through">
                      {formatNaira(product.originalPrice)}
                    </span>
                  ) : null}
                  <ProductStatusBadge status={product.status} />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-ink-faint">
                  <span>Added {formatDate(product.createdAt)}</span>
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
