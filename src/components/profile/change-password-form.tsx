import { AlertCircle } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import { Spinner } from '#/components/ui/spinner'
import { useToast } from '#/components/ui/toast'
import { useChangePasswordMutation } from '#/hooks/mutations/auth-mutations'
import { getErrorMessage } from '#/lib/get-error-message'
import { changePasswordFormSchema } from '#/schemas/auth-schema'
import type { ChangePasswordFormValues } from '#/types/admin'

export function ChangePasswordForm() {
  const { toast } = useToast()
  const changeMutation = useChangePasswordMutation()
  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordFormSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  const onSubmit = (values: ChangePasswordFormValues) => {
    changeMutation.mutate(
      {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      },
      {
        onSuccess: () => {
          form.reset()
          toast({
            title: 'Password updated',
            description: 'Use your new password the next time you sign in.',
            variant: 'success',
          })
        },
        onError: (error) => {
          toast({
            title: 'Could not update password',
            description: getErrorMessage(error),
            variant: 'error',
          })
        },
      },
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Change password</CardTitle>
        <CardDescription>
          Choose a new password with at least eight characters.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          {changeMutation.error ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-danger/25 bg-danger-soft px-3 py-2.5 text-sm text-danger"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
              />
              <span>{getErrorMessage(changeMutation.error)}</span>
            </div>
          ) : null}

          <FormField
            label="Current password"
            htmlFor="current-password"
            error={form.formState.errors.currentPassword?.message}
            required
          >
            <Input
              id="current-password"
              type="password"
              autoComplete="current-password"
              aria-invalid={Boolean(
                form.formState.errors.currentPassword,
              )}
              {...form.register('currentPassword')}
            />
          </FormField>

          <FormField
            label="New password"
            htmlFor="new-password"
            error={form.formState.errors.newPassword?.message}
            required
          >
            <Input
              id="new-password"
              type="password"
              autoComplete="new-password"
              aria-invalid={Boolean(form.formState.errors.newPassword)}
              {...form.register('newPassword')}
            />
          </FormField>

          <FormField
            label="Confirm new password"
            htmlFor="confirm-password"
            error={form.formState.errors.confirmPassword?.message}
            required
          >
            <Input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              aria-invalid={Boolean(
                form.formState.errors.confirmPassword,
              )}
              {...form.register('confirmPassword')}
            />
          </FormField>

          <div className="flex justify-end">
            <Button type="submit" disabled={changeMutation.isPending}>
              {changeMutation.isPending ? (
                <Spinner label="Updating password" />
              ) : null}
              Update password
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
