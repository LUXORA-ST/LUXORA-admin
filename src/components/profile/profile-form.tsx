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
import { useUpdateProfileMutation } from '#/hooks/mutations/auth-mutations'
import { getErrorMessage } from '#/lib/get-error-message'
import { profileFormSchema } from '#/schemas/auth-schema'
import type { AdminUser, ProfileFormValues } from '#/types/admin'

interface ProfileFormProps {
  user: AdminUser
}

export function ProfileForm({ user }: ProfileFormProps) {
  const { toast } = useToast()
  const updateMutation = useUpdateProfileMutation()
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: { name: user.name, email: user.email },
  })

  const onSubmit = (values: ProfileFormValues) => {
    updateMutation.mutate(values, {
      onSuccess: () => {
        form.reset(values)
        toast({
          title: 'Profile updated',
          description: 'Your account details have been saved.',
          variant: 'success',
        })
      },
      onError: (error) => {
        toast({
          title: 'Could not update profile',
          description: getErrorMessage(error),
          variant: 'error',
        })
      },
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile details</CardTitle>
        <CardDescription>
          The name and email attached to your admin account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          {updateMutation.error ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-danger/25 bg-danger-soft px-3 py-2.5 text-sm text-danger"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
              />
              <span>{getErrorMessage(updateMutation.error)}</span>
            </div>
          ) : null}

          <FormField
            label="Full name"
            htmlFor="profile-name"
            error={form.formState.errors.name?.message}
            required
          >
            <Input
              id="profile-name"
              autoComplete="name"
              aria-invalid={Boolean(form.formState.errors.name)}
              {...form.register('name')}
            />
          </FormField>

          <FormField
            label="Email address"
            htmlFor="profile-email"
            error={form.formState.errors.email?.message}
            required
          >
            <Input
              id="profile-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              aria-invalid={Boolean(form.formState.errors.email)}
              {...form.register('email')}
            />
          </FormField>

          <div className="flex justify-end">
            <Button type="submit" disabled={updateMutation.isPending}>
              {updateMutation.isPending ? (
                <Spinner label="Saving profile" />
              ) : null}
              Save profile
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
