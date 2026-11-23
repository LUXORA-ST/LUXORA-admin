import { useState } from 'react'
import { ArrowUpRight, ImageOff } from 'lucide-react'
import { formatNaira } from '#/lib/format-currency'
import type { ProductImage } from '#/types/product'

interface StorefrontProductCardProps {
  name: string
  salePrice: number
  originalPrice: number
  image?: ProductImage
  isSoldOut: boolean
}

type StorefrontBadgeTone = 'sale' | 'muted'

const badgeToneClasses: Record<StorefrontBadgeTone, string> = {
  sale: 'bg-primary text-white',
  muted: 'bg-background-deep text-ink-muted',
}

function StorefrontBadge({
  tone,
  children,
}: {
  tone: StorefrontBadgeTone
  children: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] ${badgeToneClasses[tone]}`}
    >
      {children}
    </span>
  )
}

function StorefrontProductImage({
  image,
  name,
}: {
  image?: ProductImage
  name: string
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const src = image?.url ?? ''
  const hasFailed = !src || failedSrc === src

  return (
    <div className="product-media relative aspect-4/5 overflow-hidden rounded-none">
      {hasFailed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink-faint">
          <ImageOff aria-hidden="true" className="size-6" />
          <span className="text-[0.65rem] uppercase tracking-[0.16em]">
            Image unavailable
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={image?.alt || name || 'Product image'}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
          className="absolute inset-0 size-full object-contain p-5"
        />
      )}
    </div>
  )
}

export function StorefrontProductCard({
  name,
  salePrice,
  originalPrice,
  image,
  isSoldOut,
}: StorefrontProductCardProps) {
  const isOnSale = originalPrice > salePrice

  return (
    <article className="group">
      <div className="flex h-full flex-col overflow-hidden rounded-b-xl border border-border bg-surface transition-all duration-300 hover:border-border-strong hover:shadow-xs">
        <div className="relative">
          <StorefrontProductImage image={image} name={name} />
          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {isSoldOut ? (
              <StorefrontBadge tone="muted">Sold out</StorefrontBadge>
            ) : isOnSale ? (
              <StorefrontBadge tone="sale">Sale</StorefrontBadge>
            ) : null}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="line-clamp-2 font-sans text-sm font-semibold leading-5 text-ink">
              {name.trim() || 'Untitled product'}
            </h3>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-ink-faint transition-colors group-hover:text-primary"
            />
          </div>
          <span className="mt-auto flex flex-col gap-1">
            <span className="text-sm font-semibold tracking-tight text-primary">
              {formatNaira(salePrice)}
            </span>
            {originalPrice > 0 ? (
              <span className="text-xs text-ink-faint line-through">
                {formatNaira(originalPrice)}
              </span>
            ) : null}
          </span>
        </div>
      </div>
    </article>
  )
}
