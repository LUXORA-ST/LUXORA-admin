import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '#/components/layout/page-header'
import { SettingsForm } from '#/components/settings/settings-form'
import { SettingsSkeleton } from '#/components/settings/settings-skeleton'
import { Button } from '#/components/ui/button'
import { ErrorState } from '#/components/ui/error-state'
import { useToast } from '#/components/ui/toast'
import { useSettingsQuery } from '#/hooks/queries/settings-queries'
import { useUpdateSettingsMutation } from '#/hooks/mutations/settings-mutations'
import { getErrorMessage } from '#/lib/get-error-message'
import type { StoreSettingsInput } from '#/types/store-settings'

export const Route = createFileRoute('/dashboard/settings')({
  component: SettingsPage,
  staticData: { title: 'Store settings' },
  head: () => ({ meta: [{ title: 'Store settings · LUXORA Admin' }] }),
})

function SettingsPage() {
  const { toast } = useToast()
  const settingsQuery = useSettingsQuery()
  const updateMutation = useUpdateSettingsMutation()

  const handleSubmit = (values: StoreSettingsInput) => {
    updateMutation.mutate(values, {
      onSuccess: () => {
        toast({
          title: 'Settings saved',
          description: 'Your storefront details are up to date.',
          variant: 'success',
        })
      },
      onError: (error) => {
        toast({
          title: 'Could not save settings',
          description: getErrorMessage(error),
          variant: 'error',
        })
      },
    })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Store settings"
        description="Keep the storefront details, contact information and delivery notes current."
        actions={
          <Button
            type="submit"
            form="settings-form"
            disabled={
              settingsQuery.isPending || updateMutation.isPending
            }
          >
            Save changes
          </Button>
        }
      />

      {settingsQuery.isPending ? (
        <SettingsSkeleton />
      ) : settingsQuery.isError ? (
        <ErrorState
          title="Could not load settings"
          message={getErrorMessage(settingsQuery.error)}
          onRetry={() => void settingsQuery.refetch()}
        />
      ) : (
        <SettingsForm
          settings={settingsQuery.data}
          onSubmit={handleSubmit}
          isSubmitting={updateMutation.isPending}
          error={
            updateMutation.error
              ? getErrorMessage(updateMutation.error)
              : undefined
          }
        />
      )}
    </div>
  )
}
