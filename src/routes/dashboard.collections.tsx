import { useEffect, useState } from 'react'
import { Layers, Plus } from 'lucide-react'
import {
  Link,
  createFileRoute,
  useNavigate,
} from '@tanstack/react-router'
import { z } from 'zod'
import { AssignProductsSheet } from '#/components/collections/assign-products-sheet'
import { CollectionCard } from '#/components/collections/collection-card'
import { CollectionFormDialog } from '#/components/collections/collection-form-dialog'
import { CollectionsSkeleton } from '#/components/collections/collections-skeleton'
import { PageHeader } from '#/components/layout/page-header'
import { Button } from '#/components/ui/button'
import { ConfirmDialog } from '#/components/ui/confirm-dialog'
import { EmptyState } from '#/components/ui/empty-state'
import { ErrorState } from '#/components/ui/error-state'
import { useToast } from '#/components/ui/toast'
import { useCollectionsQuery } from '#/hooks/queries/collection-queries'
import { useProductsQuery } from '#/hooks/queries/product-queries'
import {
  useAssignProductsMutation,
  useCreateCollectionMutation,
  useDeleteCollectionMutation,
  useReorderCollectionsMutation,
  useUpdateCollectionMutation,
} from '#/hooks/mutations/collection-mutations'
import { getErrorMessage } from '#/lib/get-error-message'
import type { Collection, CollectionInput } from '#/types/collection'

const collectionsSearchSchema = z.object({
  create: z.literal('1').optional(),
})

export const Route = createFileRoute('/dashboard/collections')({
  validateSearch: collectionsSearchSchema,
  component: CollectionsPage,
  staticData: { title: 'Collections' },
  head: () => ({ meta: [{ title: 'Collections · LUXORA Admin' }] }),
})

function toCollectionInput(
  collection: Collection,
  isActive: boolean,
): CollectionInput {
  return {
    title: collection.title,
    description: collection.description ?? '',
    month: collection.month,
    year: collection.year,
    backgroundColor: collection.backgroundColor,
    displayOrder: collection.displayOrder,
    isActive,
  }
}

function CollectionsPage() {
  const search = Route.useSearch()
  const navigate = useNavigate()
  const { toast } = useToast()

  const [formOpen, setFormOpen] = useState(false)
  const [editingCollection, setEditingCollection] = useState<
    Collection | undefined
  >()
  const [deleteTarget, setDeleteTarget] = useState<Collection | null>(null)
  const [assignTarget, setAssignTarget] = useState<Collection | null>(null)

  const collectionsQuery = useCollectionsQuery()
  const productsQuery = useProductsQuery({ page: 1, pageSize: 100 })
  const createMutation = useCreateCollectionMutation()
  const updateMutation = useUpdateCollectionMutation()
  const deleteMutation = useDeleteCollectionMutation()
  const reorderMutation = useReorderCollectionsMutation()
  const assignMutation = useAssignProductsMutation()

  useEffect(() => {
    if (search.create !== '1') return
    setEditingCollection(undefined)
    setFormOpen(true)
    void navigate({
      to: '/dashboard/collections',
      search: {},
      replace: true,
    })
  }, [search.create, navigate])

  const collections = collectionsQuery.data ?? []
  const products = productsQuery.data?.items ?? []
  const nextOrder =
    collections.reduce(
      (highest, collection) => Math.max(highest, collection.displayOrder),
      0,
    ) + 1

  const productCounts = new Map<string, number>()
  for (const product of products) {
    productCounts.set(
      product.collectionId,
      (productCounts.get(product.collectionId) ?? 0) + 1,
    )
  }

  const openCreate = () => {
    createMutation.reset()
    updateMutation.reset()
    setEditingCollection(undefined)
    setFormOpen(true)
  }

  const openEdit = (collection: Collection) => {
    createMutation.reset()
    updateMutation.reset()
    setEditingCollection(collection)
    setFormOpen(true)
  }

  const handleFormSubmit = (values: CollectionInput) => {
    if (editingCollection) {
      updateMutation.mutate(
        { collectionId: editingCollection.id, input: values },
        {
          onSuccess: (collection) => {
            setFormOpen(false)
            setEditingCollection(undefined)
            toast({
              title: 'Collection updated',
              description: `${collection.title} has been saved.`,
              variant: 'success',
            })
          },
          onError: (error) => {
            toast({
              title: 'Could not save collection',
              description: getErrorMessage(error),
              variant: 'error',
            })
          },
        },
      )
      return
    }

    createMutation.mutate(values, {
      onSuccess: (collection) => {
        setFormOpen(false)
        toast({
          title: 'Collection created',
          description: `${collection.title} is ready for products.`,
          variant: 'success',
        })
      },
      onError: (error) => {
        toast({
          title: 'Could not create collection',
          description: getErrorMessage(error),
          variant: 'error',
        })
      },
    })
  }

  const handleToggleActive = (collection: Collection, isActive: boolean) => {
    updateMutation.mutate(
      {
        collectionId: collection.id,
        input: toCollectionInput(collection, isActive),
      },
      {
        onSuccess: () => {
          toast({
            title: isActive ? 'Collection visible' : 'Collection hidden',
            description: `${collection.title} is now ${
              isActive ? 'visible' : 'hidden'
            } on the storefront.`,
            variant: 'success',
          })
        },
        onError: (error) => {
          toast({
            title: 'Could not update collection',
            description: getErrorMessage(error),
            variant: 'error',
          })
        },
      },
    )
  }

  const handleReorder = (collection: Collection, direction: -1 | 1) => {
    const index = collections.findIndex((item) => item.id === collection.id)
    const targetIndex = index + direction
    if (index < 0 || targetIndex < 0 || targetIndex >= collections.length) return

    const reordered = [...collections]
    const [moved] = reordered.splice(index, 1)
    reordered.splice(targetIndex, 0, moved)

    reorderMutation.mutate(
      reordered.map((item) => item.id),
      {
        onSuccess: () => {
          toast({
            title: 'Order updated',
            description: 'The collection order has been saved.',
            variant: 'success',
          })
        },
        onError: (error) => {
          toast({
            title: 'Could not reorder collections',
            description: getErrorMessage(error),
            variant: 'error',
          })
        },
      },
    )
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    const collection = deleteTarget
    deleteMutation.mutate(collection.id, {
      onSuccess: () => {
        setDeleteTarget(null)
        toast({
          title: 'Collection deleted',
          description: `${collection.title} has been removed.`,
          variant: 'success',
        })
      },
      onError: (error) => {
        toast({
          title: 'Could not delete collection',
          description: getErrorMessage(error),
          variant: 'error',
        })
      },
    })
  }

  const handleAssign = (productIds: string[]) => {
    if (!assignTarget) return
    const collection = assignTarget
    assignMutation.mutate(
      { collectionId: collection.id, productIds },
      {
        onSuccess: () => {
          setAssignTarget(null)
          toast({
            title: 'Products assigned',
            description: `${productIds.length} product${
              productIds.length === 1 ? '' : 's'
            } moved to ${collection.title}.`,
            variant: 'success',
          })
        },
        onError: (error) => {
          toast({
            title: 'Could not assign products',
            description: getErrorMessage(error),
            variant: 'error',
          })
        },
      },
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Collections"
        description="Curate the edits that give the storefront its rhythm. Drag-free ordering keeps the sequence intentional."
        actions={
          <Button onClick={openCreate}>
            <Plus aria-hidden="true" className="size-4" />
            Create collection
          </Button>
        }
      />

      {collectionsQuery.isPending ? (
        <CollectionsSkeleton />
      ) : collectionsQuery.isError ? (
        <ErrorState
          title="Could not load collections"
          message={getErrorMessage(collectionsQuery.error)}
          onRetry={() => void collectionsQuery.refetch()}
        />
      ) : collections.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No collections yet"
          description="Create your first edit to organise products on the storefront."
          action={
            <Button onClick={openCreate}>
              <Plus aria-hidden="true" className="size-4" />
              Create collection
            </Button>
          }
        />
      ) : (
        <>
          {productsQuery.isError ? (
            <div className="flex flex-col gap-2 rounded-lg border border-warning/25 bg-warning-soft px-4 py-3 text-sm text-warning sm:flex-row sm:items-center sm:justify-between">
              <span>
                Product counts could not be loaded. Assignment details may be
                incomplete.
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => void productsQuery.refetch()}
                className="self-start text-warning sm:self-auto"
              >
                Retry
              </Button>
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {collections.map((collection, index) => (
              <CollectionCard
                key={collection.id}
                collection={collection}
                productCount={productCounts.get(collection.id) ?? 0}
                isFirst={index === 0}
                isLast={index === collections.length - 1}
                isUpdating={
                  reorderMutation.isPending ||
                  (updateMutation.isPending &&
                    updateMutation.variables.collectionId === collection.id)
                }
                onEdit={() => openEdit(collection)}
                onAssign={() => setAssignTarget(collection)}
                onDelete={() => setDeleteTarget(collection)}
                onMoveUp={() => handleReorder(collection, -1)}
                onMoveDown={() => handleReorder(collection, 1)}
                onToggleActive={(isActive) =>
                  handleToggleActive(collection, isActive)
                }
              />
            ))}
          </div>

          <p className="text-xs leading-5 text-ink-faint">
            Need a new edit?{' '}
            <button
              type="button"
              onClick={openCreate}
              className="font-semibold text-primary hover:underline"
            >
              Create a collection
            </button>{' '}
            or{' '}
            <Link
              to="/dashboard/products"
              className="font-semibold text-primary hover:underline"
            >
              manage products
            </Link>
            .
          </p>
        </>
      )}

      <CollectionFormDialog
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open)
          if (!open) setEditingCollection(undefined)
        }}
        collection={editingCollection}
        nextOrder={nextOrder}
        onSubmit={handleFormSubmit}
        isSubmitting={
          editingCollection
            ? updateMutation.isPending
            : createMutation.isPending
        }
        error={
          formOpen
            ? editingCollection
              ? updateMutation.error
                ? getErrorMessage(updateMutation.error)
                : undefined
              : createMutation.error
                ? getErrorMessage(createMutation.error)
                : undefined
            : undefined
        }
      />

      <AssignProductsSheet
        open={Boolean(assignTarget)}
        onOpenChange={(open) => {
          if (!open) setAssignTarget(null)
        }}
        collection={assignTarget}
        products={products}
        isSubmitting={assignMutation.isPending}
        onAssign={handleAssign}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        title="Delete collection?"
        description={
          deleteTarget
            ? `“${deleteTarget.title}” will be permanently removed. This cannot be undone.`
            : ''
        }
        confirmLabel="Delete collection"
        onConfirm={handleDelete}
        loading={deleteMutation.isPending}
      />
    </div>
  )
}
