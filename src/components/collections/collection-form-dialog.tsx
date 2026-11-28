import { CollectionForm } from '#/components/collections/collection-form'
import { Button } from '#/components/ui/button'
import { Dialog } from '#/components/ui/dialog'
import { Spinner } from '#/components/ui/spinner'
import type {
  Collection,
  CollectionInput,
} from '#/types/collection'

interface CollectionFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  collection?: Collection
  nextOrder: number
  onSubmit: (values: CollectionInput) => void
  isSubmitting: boolean
  error?: string
}

export function CollectionFormDialog({
  open,
  onOpenChange,
  collection,
  nextOrder,
  onSubmit,
  isSubmitting,
  error,
}: CollectionFormDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={collection ? 'Edit collection' : 'New collection'}
      description={
        collection
          ? 'Update how this edit appears on the storefront.'
          : 'Create a considered edit for the LUXORA storefront.'
      }
      size="lg"
      footer={
        <>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" form="collection-form" disabled={isSubmitting}>
            {isSubmitting ? <Spinner label="Saving collection" /> : null}
            {collection ? 'Save changes' : 'Create collection'}
          </Button>
        </>
      }
    >
      <CollectionForm
        key={collection?.id ?? 'new'}
        collection={collection}
        nextOrder={nextOrder}
        onSubmit={onSubmit}
        isSubmitting={isSubmitting}
        error={error}
      />
    </Dialog>
  )
}
