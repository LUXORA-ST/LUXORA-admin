import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '#/lib/cn'

interface ProductThumbProps {
  src?: string
  alt: string
  className?: string
  imageClassName?: string
}

export function ProductThumb({
  src,
  alt,
  className,
  imageClassName,
}: ProductThumbProps) {
  const [failed, setFailed] = useState(false)

  return (
    <span
      className={cn(
        'relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-background-deep',
        className,
      )}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn('size-full object-cover', imageClassName)}
          onError={() => setFailed(true)}
        />
      ) : (
        <ImageOff aria-hidden="true" className="size-4 text-ink-faint" />
      )}
    </span>
  )
}
