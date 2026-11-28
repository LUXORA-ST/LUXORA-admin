import { useRef, useState } from 'react'
import { ImagePlus, Trash2, Upload } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Spinner } from '#/components/ui/spinner'
import { getErrorMessage } from '#/lib/get-error-message'
import {
  revokePreviewUrl,
  uploadImage,
} from '#/services/upload-service'

interface LogoUploaderProps {
  value: string | null
  onChange: (value: string | null) => void
  disabled?: boolean
}

export function LogoUploader({
  value,
  onChange,
  disabled = false,
}: LogoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setIsUploading(true)
    setError(null)
    try {
      const uploaded = await uploadImage(file)
      if (value) revokePreviewUrl(value)
      onChange(uploaded.url)
    } catch (uploadFailure) {
      setError(getErrorMessage(uploadFailure))
    } finally {
      setIsUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  const handleRemove = () => {
    if (value) revokePreviewUrl(value)
    onChange(null)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-background-deep">
          {value ? (
            <img
              src={value}
              alt="Store logo"
              className="size-full object-contain p-2"
            />
          ) : (
            <ImagePlus aria-hidden="true" className="size-6 text-ink-faint" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink">Store logo</p>
          <p className="mt-0.5 text-xs leading-5 text-ink-muted">
            Use a square PNG, JPG, WebP or AVIF up to 5MB.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => inputRef.current?.click()}
              disabled={disabled || isUploading}
            >
              {isUploading ? (
                <Spinner label="Uploading logo" />
              ) : (
                <Upload aria-hidden="true" className="size-3.5" />
              )}
              {value ? 'Replace' : 'Upload'}
            </Button>
            {value ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleRemove}
                disabled={disabled || isUploading}
                className="text-danger hover:bg-danger-soft"
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
                Remove
              </Button>
            ) : null}
          </div>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="sr-only"
        aria-label="Upload store logo"
        onChange={(event) => void handleFile(event.target.files?.[0])}
      />
      {error ? (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
