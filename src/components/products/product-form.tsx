import { useState } from 'react'
import { AlertCircle, Eye, Lock } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { Link } from '@tanstack/react-router'
import { ProductImageUploader } from '#/components/products/product-image-uploader'
import { StorefrontPreviewDialog } from '#/components/products/preview/storefront-preview-dialog'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import { Skeleton } from '#/components/ui/skeleton'
import { Spinner } from '#/components/ui/spinner'
import { Switch } from '#/components/ui/switch'
import { Textarea } from '#/components/ui/textarea'
import { formatDateTime } from '#/lib/format-date'
import { productFormSchema } from '#/schemas/product-schema'
import type { Collection } from '#/types/collection'
import type { Product, ProductFormValues, ProductInput } from '#/types/product'

interface ProductFormProps {
  mode: 'create' | 'edit'
  product?: Product
  collections: Collection[]
  lockedCollectionId?: string
  collectionWindowEndsAt?: string
  formId?: string
  onSubmit: (values: ProductInput) => void
  isSubmitting: boolean
  error?: string
}

function getDefaultValues(
  product: Product | undefined,
  collections: Collection[],
  lockedCollectionId: string | undefined,
): ProductFormValues {
  if (product) {
    return {
      name: product.name,
      description: product.description,
      salePrice: product.salePrice,
      originalPrice: product.originalPrice,
      collectionId: product.collectionId,
      status: product.status,
      images: product.images,
    }
  }

  const defaultCollectionId = collections.length > 0 ? collections[0].id : ''

  return {
    name: '',
    description: '',
    salePrice: 0,
    originalPrice: 0,
    collectionId: lockedCollectionId ?? defaultCollectionId,
    status: 'active',
    images: [],
  }
}

export function ProductForm({
  mode,
  product,
  collections,
  lockedCollectionId,
  collectionWindowEndsAt,
  formId = 'product-form',
  onSubmit,
  isSubmitting,
  error,
}: ProductFormProps) {
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: getDefaultValues(product, collections, lockedCollectionId),
  })
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const images = form.watch('images')
  const name = form.watch('name')
  const description = form.watch('description')
  const collectionId = form.watch('collectionId')
  const status = form.watch('status')
  const salePrice = form.watch('salePrice')
  const originalPrice = form.watch('originalPrice')

  const imageError =
    form.formState.errors.images?.message ??
    form.formState.errors.images?.root?.message

  const selectedCollection = collections.find(
    (collection) => collection.id === collectionId,
  )

  const previewCollection = selectedCollection
    ? {
        title: selectedCollection.title,
        description: selectedCollection.description,
        backgroundColor: selectedCollection.backgroundColor,
      }
    : undefined
  const previewSalePrice = Number.isFinite(salePrice) ? salePrice : 0
  const previewOriginalPrice = Number.isFinite(originalPrice)
    ? originalPrice
    : 0

  const handleSubmit = form.handleSubmit((values) => {
    const normalizedImages = values.images.map((image, index) => ({
      ...image,
      alt: index === 0 ? values.name : `${values.name} detail ${index + 1}`,
    }))
    onSubmit({ ...values, images: normalizedImages })
  })

  return (
    <form id={formId} onSubmit={handleSubmit} className="space-y-6" noValidate>
      {error ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-danger/25 bg-danger-soft px-3 py-2.5 text-sm text-danger"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Product details</CardTitle>
              <CardDescription>
                The name and description customers will see.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <FormField
                label="Product name"
                htmlFor="product-name"
                error={form.formState.errors.name?.message}
                required
              >
                <Input
                  id="product-name"
                  placeholder="e.g. Structured leather satchel"
                  aria-invalid={Boolean(form.formState.errors.name)}
                  {...form.register('name')}
                />
              </FormField>

              <FormField
                label="Description"
                htmlFor="product-description"
                error={form.formState.errors.description?.message}
                description={`${description.length}/2000 characters`}
                required
              >
                <Textarea
                  id="product-description"
                  placeholder="Describe the material, shape and details of the piece."
                  rows={5}
                  maxLength={2000}
                  aria-invalid={Boolean(form.formState.errors.description)}
                  {...form.register('description')}
                />
              </FormField>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>
                Prices are in Nigerian naira (NGN).
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Sale price"
                htmlFor="product-sale-price"
                error={form.formState.errors.salePrice?.message}
                required
              >
                <Input
                  id="product-sale-price"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  placeholder="0"
                  aria-invalid={Boolean(form.formState.errors.salePrice)}
                  {...form.register('salePrice', { valueAsNumber: true })}
                />
              </FormField>

              <FormField
                label="Original price"
                htmlFor="product-original-price"
                error={form.formState.errors.originalPrice?.message}
                description="Shown struck through when higher than the sale price."
                required
              >
                <Input
                  id="product-original-price"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  placeholder="0"
                  aria-invalid={Boolean(form.formState.errors.originalPrice)}
                  {...form.register('originalPrice', {
                    valueAsNumber: true,
                  })}
                />
              </FormField>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Images</CardTitle>
              <CardDescription>
                Clear, well-lit images help customers choose with confidence.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProductImageUploader
                images={images}
                productName={name}
                error={imageError}
                onChange={(nextImages) =>
                  form.setValue('images', nextImages, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Organisation</CardTitle>
              <CardDescription>Choose where the piece appears.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <FormField
                label="Collection"
                htmlFor="product-collection"
                error={form.formState.errors.collectionId?.message}
                description={
                  mode === 'create'
                    ? 'Locked to the active two-week collection.'
                    : 'Products stay in the collection they were uploaded to.'
                }
                required
              >
                <div className="flex items-start justify-between gap-3 rounded-lg border border-border bg-background-deep/40 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {selectedCollection?.title ?? 'No collection selected'}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-ink-muted">
                      {mode === 'create' && collectionWindowEndsAt
                        ? `Uploads close ${formatDateTime(
                            collectionWindowEndsAt,
                          )}.`
                        : (selectedCollection?.description ??
                          'This product keeps its original collection.')}
                    </p>
                  </div>
                  <Lock
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-ink-faint"
                  />
                </div>
                <input
                  id="product-collection"
                  type="hidden"
                  {...form.register('collectionId')}
                />
              </FormField>

              <Controller
                control={form.control}
                name="status"
                render={({ field }) => (
                  <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-background-deep/40 p-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">Active</p>
                      <p className="mt-0.5 text-xs leading-5 text-ink-muted">
                        {field.value === 'active'
                          ? 'Visible on the storefront.'
                          : 'Hidden from shoppers.'}
                      </p>
                    </div>
                    <Switch
                      checked={field.value === 'active'}
                      onCheckedChange={(checked) =>
                        field.onChange(checked ? 'active' : 'inactive')
                      }
                      aria-label="Product is active"
                    />
                  </div>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>
                See the exact storefront card before saving.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => setIsPreviewOpen(true)}
              >
                <Eye aria-hidden="true" className="size-4" />
                Preview product
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <StorefrontPreviewDialog
        open={isPreviewOpen}
        onOpenChange={setIsPreviewOpen}
        name={name}
        salePrice={previewSalePrice}
        originalPrice={previewOriginalPrice}
        images={images}
        isSoldOut={status === 'inactive'}
        collection={previewCollection}
      />

      <div className="sticky bottom-0 -mx-4 border-t border-border bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0">
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button asChild variant="outline" disabled={isSubmitting}>
            <Link to="/dashboard/products">Cancel</Link>
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Spinner label="Saving product" /> : null}
            {mode === 'create' ? 'Create product' : 'Save changes'}
          </Button>
        </div>
      </div>
    </form>
  )
}

export function ProductFormSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="space-y-6">
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-44 rounded-xl" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
      <div className="space-y-6">
        <Skeleton className="h-52 rounded-xl" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
    </div>
  )
}
