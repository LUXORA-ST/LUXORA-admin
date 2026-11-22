import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Dialog as RadixDialog } from 'radix-ui'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/cn'

type SheetSide = 'left' | 'right' | 'bottom'

interface SheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  side?: SheetSide
  className?: string
  bodyClassName?: string
}

const sideClasses: Record<SheetSide, string> = {
  left: 'inset-y-0 left-0 h-full w-[88vw] max-w-xs border-r sm:max-w-sm',
  right: 'inset-y-0 right-0 h-full w-[88vw] max-w-md border-l',
  bottom:
    'inset-x-0 bottom-0 max-h-[90dvh] w-full rounded-t-2xl border-t sm:inset-x-auto sm:right-0 sm:top-0 sm:h-full sm:max-h-none sm:w-[28rem] sm:rounded-none sm:border-l sm:border-t-0',
}

export function Sheet({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  side = 'right',
  className,
  bodyClassName,
}: SheetProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm" />
        <RadixDialog.Content
          className={cn(
            'fixed z-50 flex flex-col overflow-hidden border-border bg-surface shadow-float focus:outline-none',
            sideClasses[side],
            className,
          )}
        >
          <div className="flex items-start gap-4 border-b border-border p-5">
            <div className="min-w-0 flex-1">
              <RadixDialog.Title className="font-display text-xl leading-tight text-ink">
                {title}
              </RadixDialog.Title>
              {description ? (
                <RadixDialog.Description className="mt-1.5 text-sm leading-6 text-ink-muted">
                  {description}
                </RadixDialog.Description>
              ) : null}
            </div>
            <RadixDialog.Close asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Close panel"
                className="-mr-1 -mt-1"
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            </RadixDialog.Close>
          </div>

          <div
            className={cn(
              'admin-scrollbar flex-1 overflow-y-auto p-5',
              bodyClassName,
            )}
          >
            {children}
          </div>

          {footer ? (
            <div className="safe-bottom border-t border-border p-4">
              {footer}
            </div>
          ) : null}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}
