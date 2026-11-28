import { CalendarClock, Layers, Plus } from 'lucide-react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { PageHeader } from '#/components/layout/page-header'
import {
  ProductForm,
  ProductFormSkeleton,
} from '#/components/products/product-form'
import { Button } from '#/components/ui/button'
import { EmptyState } from '#/components/ui/empty-state'
import { ErrorState } from '#/components/ui/error-state'
import { useToast } from '#/components/ui/toast'
import { useCollectionWindow } from '#/hooks/use-collection-window'
import { useCollectionsQuery } from '#/hooks/queries/collection-queries'
import { useCreateProductMutation } from '#/hooks/mutations/product-mutations'
import { getErrorMessage } from '#/lib/get-error-message'
import type { ProductInput } from '#/types/product'

export const Route = createFileRoute('/dashboard/products/new')({
  component: NewProductPage,
  staticData: { title: 'New product' },
  head: () => ({ meta: [{ title: 'New product · LUXORA Admin' }] }),
})

function NewProductPage() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const collectionsQuery = useCollectionsQuery()
  const createMutation = useCreateProductMutation()

  const handleSubmit = (values: ProductInput) => {
    createMutation.mutate(values, {
      onSuccess: (product) => {
        toast({
          title: 'Product created',
          description: `${product.name} is now in your catalogue.`,
          variant: 'success',
        })
        void navigate({
          to: '/dashboard/products/$productId',
          params: { productId: product.id },
        })
      },
      onError: (error) => {
        toast({
          title: 'Could not create product',
          description: getErrorMessage(error),
          variant: 'error',
        })
      },
    })
  }

  const collections = collectionsQuery.data ?? []
  const collectionWindow = useCollectionWindow(collections)
  const currentCollection = collectionWindow.status.currentCollection

  return (
    <div className="space-y-6">
      <PageHeader
        title="Add product"
        description="Create a new piece for the LUXORA catalogue."
        actions={
          <Button asChild variant="outline">
            <Link to="/dashboard/products">Back to products</Link>
          </Button>
        }
      />

      {collectionsQuery.isPending ? (
        <ProductFormSkeleton />
      ) : collectionsQuery.isError ? (
        <ErrorState
          title="Could not load collections"
          message={getErrorMessage(collectionsQuery.error)}
          onRetry={() => void collectionsQuery.refetch()}
        />
      ) : collections.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="Create a collection first"
          description="Every product belongs to a collection. Create one, then come back to add the piece."
          action={
            <Button asChild>
              <Link to="/dashboard/collections" search={{ create: '1' }}>
                <Plus aria-hidden="true" className="size-4" />
                Create collection
              </Link>
            </Button>
          }
        />
      ) : !currentCollection ? (
        <EmptyState
          icon={CalendarClock}
          title="Select a collection first"
          description="The two-week collection window has ended. Select a collection before adding new products."
          action={
            <Button asChild>
              <Link to="/dashboard/collections">Choose collection</Link>
            </Button>
          }
        />
      ) : (
        <ProductForm
          mode="create"
          collections={collections}
          lockedCollectionId={currentCollection.id}
          collectionWindowEndsAt={collectionWindow.status.window.endsAt?.toISOString()}
          onSubmit={handleSubmit}
          isSubmitting={createMutation.isPending}
          error={
            createMutation.error
              ? getErrorMessage(createMutation.error)
              : undefined
          }
        />
      )}
    </div>
  )
}
