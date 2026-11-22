import { useEffect, useState } from 'react'
import { PackagePlus, Search } from 'lucide-react'
import { ProductThumb } from '#/components/products/product-thumb'
import { Button } from '#/components/ui/button'
import { Checkbox } from '#/components/ui/checkbox'
import { EmptyState } from '#/components/ui/empty-state'
import { Input } from '#/components/ui/input'
import { Sheet } from '#/components/ui/sheet'
import { Spinner } from '#/components/ui/spinner'
import type { Collection } from '#/types/collection'
import type { Product } from '#/types/product'

interface AssignProductsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  collection: Collection | null
  products: Product[]
  isSubmitting: boolean
  onAssign: (productIds: string[]) => void
}

export function AssignProductsSheet({
  open,
  onOpenChange,
  collection,
  products,
  isSubmitting,
  onAssign,
}: AssignProductsSheetProps) {
  const [query, setQuery] = useState('')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (!open) return
    setQuery('')
    setSelectedIds(new Set())
  }, [open, collection?.id])

  if (!collection) return null

  const alreadyInCollection = products.filter(
    (product) => product.collectionId === collection.id,
  ).length

  const availableProducts = products.filter((product) => {
    if (product.collectionId === collection.id) return false
    const search = query.trim().toLowerCase()
    if (!search) return true
    return (
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search)
    )
  })

  const toggleProduct = (productId: string) => {
    setSelectedIds((current) => {
      const next = new Set(current)
      if (next.has(productId)) {
        next.delete(productId)
      } else {
        next.add(productId)
      }
      return next
    })
  }

  const handleAssign = () => {
    if (selectedIds.size === 0) return
    onAssign([...selectedIds])
  }

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title="Assign products"
      description={`Move products into ${collection.title}.`}
      side="right"
      footer={
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            {selectedIds.size} selected
          </p>
          <div className="flex flex-col-reverse gap-2 sm:flex-row">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleAssign}
              disabled={selectedIds.size === 0 || isSubmitting}
            >
              {isSubmitting ? <Spinner label="Moving products" /> : null}
              Move products
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-faint"
          />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            aria-label="Search products to assign"
            className="pl-9"
          />
        </div>

        <p className="rounded-lg bg-background-deep/60 px-3 py-2 text-xs leading-5 text-ink-muted">
          Select products to move into this collection. Products already in
          the collection stay put.
          {alreadyInCollection > 0
            ? ` ${alreadyInCollection} product${
                alreadyInCollection === 1 ? '' : 's'
              } already here.`
            : ''}
        </p>

        {availableProducts.length === 0 ? (
          <EmptyState
            icon={PackagePlus}
            title="Nothing to move"
            description={
              products.length === 0
                ? 'Add products to the catalogue before assigning them to a collection.'
                : 'Every matching product is already in this collection.'
            }
            className="border-0 bg-transparent px-2 py-8"
          />
        ) : (
          <ul className="divide-y divide-border rounded-xl border border-border">
            {availableProducts.map((product) => {
              const checked = selectedIds.has(product.id)
              return (
                <li key={product.id}>
                  <label className="flex cursor-pointer items-center gap-3 p-3 transition-colors hover:bg-background-deep/40">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleProduct(product.id)}
                      aria-label={`Select ${product.name}`}
                    />
                    <ProductThumb
                      src={product.images[0]?.url}
                      alt={product.name}
                      className="size-11"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">
                        {product.name}
                      </span>
                      <span className="block truncate text-xs text-ink-muted">
                        {product.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </span>
                  </label>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </Sheet>
  )
}
