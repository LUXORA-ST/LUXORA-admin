import { getContrastTextColor } from '#/lib/get-contrast-text-color'

interface StorefrontCollectionHeadingProps {
  title: string
  description?: string
  backgroundColor: string
}

export function StorefrontCollectionHeading({
  title,
  description,
  backgroundColor,
}: StorefrontCollectionHeadingProps) {
  const textColor = getContrastTextColor(backgroundColor)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        style={{
          backgroundColor,
          color: textColor,
        }}
        className="rounded-t-xl px-5 py-1"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mb-2 max-w-xl text-sm leading-6 opacity-80">
                {description}
              </p>
            ) : null}
          </div>
          <span
            aria-hidden="true"
            className="mb-4 hidden h-px w-24 shrink-0 bg-current opacity-40 sm:block"
          />
        </div>
      </div>
    </div>
  )
}
