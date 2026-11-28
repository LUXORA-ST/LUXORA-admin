import { StorefrontCollectionHeading } from '#/components/products/preview/storefront-collection-heading'
import { StorefrontProductCard } from '#/components/products/preview/storefront-product-card'
import { Button } from '#/components/ui/button'
import { Dialog } from '#/components/ui/dialog'
import type { ProductImage } from '#/types/product'

interface StorefrontPreviewDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  name: string
  salePrice: number
  originalPrice: number
  images: ProductImage[]
  isSoldOut: boolean
  collection?: {
    title: string
    description?: string
    backgroundColor: string
  }
}

const fallbackCollection = {
  title: 'Collection preview',
  description: undefined,
  backgroundColor: '#F3EDE4',
}

export function StorefrontPreviewDialog({
  open,
  onOpenChange,
  name,
  salePrice,
  originalPrice,
  images,
  isSoldOut,
  collection,
}: StorefrontPreviewDialogProps) {
  const previewCollection = collection ?? fallbackCollection

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Storefront preview"
      description="Exactly how this piece will appear inside its collection."
      size="xl"
      footer={
        <Button variant="outline" onClick={() => onOpenChange(false)}>
          Close
        </Button>
      }
    >
      <div className="storefront-preview -m-5 bg-background sm:-m-6">
        <section className="border-y border-border bg-background">
          <StorefrontCollectionHeading
            title={previewCollection.title}
            description={previewCollection.description}
            backgroundColor={previewCollection.backgroundColor}
          />

          <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-1 lg:px-8">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              <StorefrontProductCard
                name={name}
                salePrice={salePrice}
                originalPrice={originalPrice}
                image={images[0]}
                isSoldOut={isSoldOut}
              />
            </div>
          </div>
        </section>
      </div>
    </Dialog>
  )
}
