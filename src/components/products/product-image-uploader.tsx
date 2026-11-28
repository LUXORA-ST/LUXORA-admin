import { useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react'
import { Button } from '#/components/ui/button'
import { IconButton } from '#/components/ui/icon-button'
import { Spinner } from '#/components/ui/spinner'
import { getErrorMessage } from '#/lib/get-error-message'
import {
  revokePreviewUrl,
  uploadImage,
} from '#/services/upload-service'
import type { ProductImage } from '#/types/product'

interface ProductImageUploaderProps {
  images: ProductImage[]
  onChange: (images: ProductImage[]) => void
  productName: string
  error?: string
}

const MAX_IMAGES = 3

export function ProductImageUploader({
  images,
  onChange,
  productName,
  error,
}: ProductImageUploaderProps) {
  const addInputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  const handleAdd = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    const remaining = MAX_IMAGES - images.length
    if (remaining <= 0) {
      setUploadError('You can add up to three images.')
      return
    }
    if (files.length > remaining) {
      setUploadError(`You can add ${remaining} more image${remaining === 1 ? '' : 's'}.`)
      return
    }

    setIsUploading(true)
    setUploadError(null)
    try {
      const uploaded: ProductImage[] = []
      for (const file of Array.from(files)) {
        uploaded.push(await uploadImage(file))
      }
      onChange([...images, ...uploaded])
    } catch (uploadFailure) {
      setUploadError(getErrorMessage(uploadFailure))
    } finally {
      setIsUploading(false)
      if (addInputRef.current) addInputRef.current.value = ''
    }
  }

  const handleReplace = async (index: number, file: File | undefined) => {
    if (!file) return
    setIsUploading(true)
    setUploadError(null)
    try {
      const uploaded = await uploadImage(file)
      const previous = images[index]
      revokePreviewUrl(previous.url)
      const next = [...images]
      next[index] = uploaded
      onChange(next)
    } catch (uploadFailure) {
      setUploadError(getErrorMessage(uploadFailure))
    } finally {
      setIsUploading(false)
    }
  }

  const handleRemove = (index: number) => {
    const target = images[index]
    revokePreviewUrl(target.url)
    onChange(images.filter((_, itemIndex) => itemIndex !== index))
  }

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction
    if (
      index < 0 ||
      index >= images.length ||
      targetIndex < 0 ||
      targetIndex >= images.length
    ) {
      return
    }
    const next = [...images]
    const [moved] = next.splice(index, 1)
    next.splice(targetIndex, 0, moved)
    onChange(next)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-ink">Product images</p>
          <p className="text-xs leading-5 text-ink-muted">
            Add up to three images. The first image is the cover.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addInputRef.current?.click()}
          disabled={isUploading || images.length >= MAX_IMAGES}
        >
          {isUploading ? (
            <Spinner label="Uploading image" />
          ) : (
            <Upload aria-hidden="true" className="size-3.5" />
          )}
          Add image
        </Button>
        <input
          ref={addInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          className="sr-only"
          aria-label="Add product images"
          onChange={(event) => void handleAdd(event.target.files)}
        />
      </div>

      {images.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background-deep/40 px-4 py-10 text-center">
          <span className="flex size-11 items-center justify-center rounded-full bg-surface text-primary shadow-xs">
            <ImagePlus aria-hidden="true" className="size-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-ink">
            No images yet
          </p>
          <p className="mt-1 max-w-xs text-xs leading-5 text-ink-muted">
            Add at least one image so customers can see the piece.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl border border-border bg-background-deep"
            >
              <div className="aspect-[4/5]">
                <img
                  src={image.url}
                  alt={image.alt || productName || 'Product image'}
                  className="size-full object-cover"
                />
              </div>

              <span className="absolute left-2 top-2 rounded-full bg-ink/80 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur">
                {index === 0 ? 'Cover' : `Image ${index + 1}`}
              </span>

              <IconButton
                label={`Remove image ${index + 1}`}
                variant="ghost"
                size="icon-sm"
                className="absolute right-1.5 top-1.5 size-7 bg-ink/70 text-white hover:bg-danger hover:text-white"
                onClick={() => handleRemove(index)}
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
              </IconButton>

              <div className="absolute inset-x-1.5 bottom-1.5 flex items-center justify-between gap-1 rounded-lg bg-ink/70 p-1 backdrop-blur">
                <div className="flex items-center gap-0.5">
                  <IconButton
                    label={`Move image ${index + 1} earlier`}
                    variant="ghost"
                    size="icon-sm"
                    className="size-7 text-white hover:bg-white/15 hover:text-white"
                    onClick={() => handleMove(index, -1)}
                    disabled={index === 0}
                  >
                    <ArrowLeft aria-hidden="true" className="size-3.5" />
                  </IconButton>
                  <IconButton
                    label={`Move image ${index + 1} later`}
                    variant="ghost"
                    size="icon-sm"
                    className="size-7 text-white hover:bg-white/15 hover:text-white"
                    onClick={() => handleMove(index, 1)}
                    disabled={index === images.length - 1}
                  >
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </IconButton>
                </div>

                <label className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-white transition-colors hover:bg-white/15">
                  <span className="sr-only">
                    Replace image {index + 1}
                  </span>
                  <RefreshCw aria-hidden="true" className="size-3.5" />
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    className="sr-only"
                    onChange={(event) =>
                      void handleReplace(index, event.target.files?.[0])
                    }
                  />
                </label>
              </div>
            </div>
          ))}

          {isUploading ? (
            <div className="flex aspect-[4/5] items-center justify-center rounded-xl border border-dashed border-border bg-background-deep/40">
              <Spinner label="Uploading image" className="size-5 text-primary" />
            </div>
          ) : null}
        </div>
      )}

      {uploadError ? (
        <p role="alert" className="text-xs font-medium text-danger">
          {uploadError}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
