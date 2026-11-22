import { AlertTriangle, Info } from 'lucide-react'
import { AlertDialog as RadixAlertDialog } from 'radix-ui'
import { Button } from '#/components/ui/button'

interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  variant?: 'danger' | 'default'
  loading?: boolean
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  variant = 'danger',
  loading = false,
}: ConfirmDialogProps) {
  const Icon = variant === 'danger' ? AlertTriangle : Info

  return (
    <RadixAlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixAlertDialog.Portal>
        <RadixAlertDialog.Overlay className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm" />
        <RadixAlertDialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-surface p-5 shadow-float focus:outline-none sm:p-6">
          <div className="flex items-start gap-3">
            <span
              className={
                variant === 'danger'
                  ? 'flex size-10 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger'
                  : 'flex size-10 shrink-0 items-center justify-center rounded-full bg-background-deep text-primary'
              }
            >
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <RadixAlertDialog.Title className="font-display text-xl leading-tight text-ink">
                {title}
              </RadixAlertDialog.Title>
              <RadixAlertDialog.Description className="mt-2 text-sm leading-6 text-ink-muted">
                {description}
              </RadixAlertDialog.Description>
            </div>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <RadixAlertDialog.Cancel asChild>
              <Button variant="outline" disabled={loading}>
                {cancelLabel}
              </Button>
            </RadixAlertDialog.Cancel>
            <RadixAlertDialog.Action asChild>
              <Button
                variant={variant === 'danger' ? 'danger' : 'primary'}
                disabled={loading}
                onClick={onConfirm}
              >
                {confirmLabel}
              </Button>
            </RadixAlertDialog.Action>
          </div>
        </RadixAlertDialog.Content>
      </RadixAlertDialog.Portal>
    </RadixAlertDialog.Root>
  )
}
