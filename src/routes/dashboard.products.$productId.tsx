import { ArrowLeft } from 'lucide-react'
import {
  Link,
  createFileRoute,
  useNavigate,
} from '@tanstack/react-router'
import { PageHeader } from '#/components/layout/page-header'
import {
  ProductForm,
  ProductFormSkeleton,
} from '#/components/products/product-form'
import { Button } from '#/components/ui/button'
import { ErrorState } from '#/components/ui/error-state'
import { useToast } from '#/components/ui/toast'
import { useCollectionsQuery } from '#/hooks/queries/collection-queries'
import { useProductQuery } from '#/hooks/queries/product-queries'
import { useUpdateProductMutation } from '#/hooks/mutations/product-mutations'
import { getErrorMessage } from '#/lib/get-error-message'
import type { ProductInput } from '#/types/product'

export const Route = createFileRoute('/dashboard/products/$productId')({
  component: EditProductPage,
  staticData: { title: 'Edit product' },
  head: () => ({ meta: [{ title: 'Edit product · LUXORA Admin' }] }),
})

function EditProductPage() {
  const { productId } = Route.useParams()
  const navigate = useNavigate()
  const { toast } = useToast()
  const productQuery = useProductQuery(productId)
  const collectionsQuery = useCollectionsQuery()
  const updateMutation = useUpdateProductMutation()

  const handleSubmit = (values: ProductInput) => {
    updateMutation.mutate(
      { productId, input: values },
      {
        onSuccess: (product) => {
          toast({
            title: 'Product updated',
            description: `${product.name} has been saved.`,
            variant: 'success',
          })
          void navigate({ to: '/dashboard/products' })
        },
        onError: (error) => {
          toast({
            title: 'Could not save product',
            description: getErrorMessage(error),
            variant: 'error',
          })
        },
      },
    )
  }

  const isLoading = productQuery.isPending || collectionsQuery.isPending
  const error = productQuery.error ?? collectionsQuery.error

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit product"
        description={
          productQuery.data
            ? `Update the details for ${productQuery.data.name}.`
            : 'Update this product.'
        }
        actions={
          <Button asChild variant="outline">
            <Link to="/dashboard/products">
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to products
            </Link>
          </Button>
        }
      />

      {isLoading ? (
        <ProductFormSkeleton />
      ) : error ? (
        <ErrorState
          title="Could not load product"
          message={getErrorMessage(error)}
          onRetry={() => {
            void productQuery.refetch()
            void collectionsQuery.refetch()
          }}
        />
      ) : productQuery.data ? (
        <ProductForm
          mode="edit"
          product={productQuery.data}
          collections={collectionsQuery.data ?? []}
          onSubmit={handleSubmit}
          isSubmitting={updateMutation.isPending}
          error={
            updateMutation.error
              ? getErrorMessage(updateMutation.error)
              : undefined
          }
        />
      ) : null}
    </div>
  )
}
