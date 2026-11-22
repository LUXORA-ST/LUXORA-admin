import type { ReactNode } from 'react'
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import { Toast as RadixToast } from 'radix-ui'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/cn'

export type ToastVariant = 'default' | 'success' | 'error' | 'info'

export interface ToastOptions {
  title: string
  description?: string
  variant?: ToastVariant
}

interface ToastItem extends ToastOptions {
  id: string
}

interface ToastContextValue {
  toast: (options: ToastOptions) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const variantClasses: Record<ToastVariant, string> = {
  default: 'border-border',
  success: 'border-success/30',
  error: 'border-danger/30',
  info: 'border-primary/20',
}

const variantIconClasses: Record<ToastVariant, string> = {
  default: 'bg-background-deep text-primary',
  success: 'bg-success-soft text-success',
  error: 'bg-danger-soft text-danger',
  info: 'bg-primary/10 text-primary',
}

function ToastIcon({ variant }: { variant: ToastVariant }) {
  if (variant === 'success') {
    return <CheckCircle2 aria-hidden="true" className="size-4" />
  }
  if (variant === 'error') {
    return <AlertCircle aria-hidden="true" className="size-4" />
  }
  return <Info aria-hidden="true" className="size-4" />
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])

  const dismiss = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const toast = useCallback((options: ToastOptions) => {
    const id = crypto.randomUUID()
    setItems((current) => [
      ...current,
      { ...options, id, variant: options.variant ?? 'default' },
    ])
  }, [])

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      <RadixToast.Provider swipeDirection="right">
        {children}
        {items.map((item) => {
          const variant = item.variant ?? 'default'
          return (
            <RadixToast.Root
              key={item.id}
              open
              duration={5000}
              onOpenChange={(open) => {
                if (!open) dismiss(item.id)
              }}
              className={cn(
                'pointer-events-auto flex w-full items-start gap-3 rounded-xl border bg-surface p-4 shadow-float',
                variantClasses[variant],
              )}
            >
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full',
                  variantIconClasses[variant],
                )}
              >
                <ToastIcon variant={variant} />
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <RadixToast.Title className="text-sm font-semibold text-ink">
                  {item.title}
                </RadixToast.Title>
                {item.description ? (
                  <RadixToast.Description className="mt-1 text-sm leading-5 text-ink-muted">
                    {item.description}
                  </RadixToast.Description>
                ) : null}
              </div>
              <RadixToast.Close asChild>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Dismiss notification"
                  className="-mr-1 -mt-1"
                >
                  <X aria-hidden="true" className="size-4" />
                </Button>
              </RadixToast.Close>
            </RadixToast.Root>
          )
        })}
        <RadixToast.Viewport className="safe-bottom fixed inset-x-0 bottom-0 z-[100] flex max-h-screen w-full flex-col gap-2 p-4 sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-96 sm:p-0" />
      </RadixToast.Provider>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider.')
  }
  return context
}
