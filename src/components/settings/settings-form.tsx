import { AlertCircle } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { LogoUploader } from '#/components/settings/logo-uploader'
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
import { Textarea } from '#/components/ui/textarea'
import { storeSettingsFormSchema } from '#/schemas/store-settings-schema'
import type {
  StoreSettings,
  StoreSettingsFormValues,
  StoreSettingsInput,
} from '#/types/store-settings'

interface SettingsFormProps {
  settings: StoreSettings
  formId?: string
  onSubmit: (values: StoreSettingsInput) => void
  isSubmitting: boolean
  error?: string
}

function toFormValues(settings: StoreSettings): StoreSettingsFormValues {
  return {
    storeName: settings.storeName,
    tagline: settings.tagline,
    description: settings.description,
    logoUrl: settings.logoUrl,
    whatsappNumber: settings.whatsappNumber ?? '',
    email: settings.email ?? '',
    phone: settings.phone ?? '',
    address: settings.address ?? '',
    socials: {
      instagram: settings.socials.instagram ?? '',
      facebook: settings.socials.facebook ?? '',
      tiktok: settings.socials.tiktok ?? '',
    },
    delivery: {
      heading: settings.delivery.heading,
      description: settings.delivery.description,
    },
  }
}

export function SettingsForm({
  settings,
  formId = 'settings-form',
  onSubmit,
  isSubmitting,
  error,
}: SettingsFormProps) {
  const form = useForm<StoreSettingsFormValues>({
    resolver: zodResolver(storeSettingsFormSchema),
    defaultValues: toFormValues(settings),
  })

  const storeName = form.watch('storeName')
  const tagline = form.watch('tagline')
  const logoUrl = form.watch('logoUrl')
  const deliveryHeading = form.watch('delivery.heading')

  return (
    <form
      id={formId}
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6"
      noValidate
    >
      {error ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-danger/25 bg-danger-soft px-3 py-2.5 text-sm text-danger"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
          />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Brand details</CardTitle>
              <CardDescription>
                The words customers see across the storefront.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <FormField
                label="Store name"
                htmlFor="store-name"
                error={form.formState.errors.storeName?.message}
                required
              >
                <Input
                  id="store-name"
                  aria-invalid={Boolean(form.formState.errors.storeName)}
                  {...form.register('storeName')}
                />
              </FormField>

              <FormField
                label="Tagline"
                htmlFor="store-tagline"
                error={form.formState.errors.tagline?.message}
                required
              >
                <Input
                  id="store-tagline"
                  aria-invalid={Boolean(form.formState.errors.tagline)}
                  {...form.register('tagline')}
                />
              </FormField>

              <FormField
                label="Store description"
                htmlFor="store-description"
                error={form.formState.errors.description?.message}
                required
              >
                <Textarea
                  id="store-description"
                  rows={4}
                  aria-invalid={Boolean(form.formState.errors.description)}
                  {...form.register('description')}
                />
              </FormField>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contact details</CardTitle>
              <CardDescription>
                How customers reach LUXORA after browsing.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="WhatsApp number"
                htmlFor="store-whatsapp"
                error={form.formState.errors.whatsappNumber?.message}
              >
                <Input
                  id="store-whatsapp"
                  inputMode="tel"
                  placeholder="+234 801 234 5678"
                  aria-invalid={Boolean(
                    form.formState.errors.whatsappNumber,
                  )}
                  {...form.register('whatsappNumber')}
                />
              </FormField>

              <FormField
                label="Phone number"
                htmlFor="store-phone"
                error={form.formState.errors.phone?.message}
              >
                <Input
                  id="store-phone"
                  inputMode="tel"
                  placeholder="+234 801 234 5678"
                  aria-invalid={Boolean(form.formState.errors.phone)}
                  {...form.register('phone')}
                />
              </FormField>

              <FormField
                label="Email address"
                htmlFor="store-email"
                error={form.formState.errors.email?.message}
                className="sm:col-span-2"
              >
                <Input
                  id="store-email"
                  type="email"
                  inputMode="email"
                  placeholder="hello@luxora.ng"
                  aria-invalid={Boolean(form.formState.errors.email)}
                  {...form.register('email')}
                />
              </FormField>

              <FormField
                label="Address"
                htmlFor="store-address"
                error={form.formState.errors.address?.message}
                className="sm:col-span-2"
              >
                <Input
                  id="store-address"
                  placeholder="Lekki Phase 1, Lagos, Nigeria"
                  aria-invalid={Boolean(form.formState.errors.address)}
                  {...form.register('address')}
                />
              </FormField>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Delivery</CardTitle>
              <CardDescription>
                Set expectations around packing and dispatch.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <FormField
                label="Delivery heading"
                htmlFor="delivery-heading"
                error={form.formState.errors.delivery?.heading?.message}
                required
              >
                <Input
                  id="delivery-heading"
                  aria-invalid={Boolean(
                    form.formState.errors.delivery?.heading,
                  )}
                  {...form.register('delivery.heading')}
                />
              </FormField>

              <FormField
                label="Delivery information"
                htmlFor="delivery-description"
                error={
                  form.formState.errors.delivery?.description?.message
                }
                required
              >
                <Textarea
                  id="delivery-description"
                  rows={4}
                  aria-invalid={Boolean(
                    form.formState.errors.delivery?.description,
                  )}
                  {...form.register('delivery.description')}
                />
              </FormField>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social links</CardTitle>
              <CardDescription>
                Full URLs, including https://.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <FormField
                label="Instagram"
                htmlFor="social-instagram"
                error={form.formState.errors.socials?.instagram?.message}
              >
                <Input
                  id="social-instagram"
                  type="url"
                  placeholder="https://instagram.com/luxora"
                  aria-invalid={Boolean(
                    form.formState.errors.socials?.instagram,
                  )}
                  {...form.register('socials.instagram')}
                />
              </FormField>

              <FormField
                label="Facebook"
                htmlFor="social-facebook"
                error={form.formState.errors.socials?.facebook?.message}
              >
                <Input
                  id="social-facebook"
                  type="url"
                  placeholder="https://facebook.com/luxora"
                  aria-invalid={Boolean(
                    form.formState.errors.socials?.facebook,
                  )}
                  {...form.register('socials.facebook')}
                />
              </FormField>

              <FormField
                label="TikTok"
                htmlFor="social-tiktok"
                error={form.formState.errors.socials?.tiktok?.message}
              >
                <Input
                  id="social-tiktok"
                  type="url"
                  placeholder="https://tiktok.com/@luxora"
                  aria-invalid={Boolean(
                    form.formState.errors.socials?.tiktok,
                  )}
                  {...form.register('socials.tiktok')}
                />
              </FormField>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Logo</CardTitle>
              <CardDescription>
                Shown in the storefront header.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Controller
                control={form.control}
                name="logoUrl"
                render={({ field }) => (
                  <LogoUploader
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isSubmitting}
                  />
                )}
              />
            </CardContent>
          </Card>

          <Card className="xl:sticky xl:top-24">
            <CardHeader>
              <CardTitle>Storefront preview</CardTitle>
              <CardDescription>
                A small taste of the storefront header.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-border bg-background-deep/50 p-5 text-center">
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt=""
                    className="mx-auto size-12 object-contain"
                  />
                ) : (
                  <p className="font-display text-2xl tracking-[0.18em] text-primary">
                    {storeName.trim() || 'LUXORA'}
                  </p>
                )}
                <p className="mt-3 font-display text-xl text-ink">
                  {storeName.trim() || 'LUXORA'}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-accent">
                  {tagline.trim() || 'Elevate Your Style.'}
                </p>
                <p className="mt-4 rounded-lg bg-surface px-3 py-2 text-xs leading-5 text-ink-muted">
                  {deliveryHeading.trim() || 'Delivery across Nigeria'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="sticky bottom-0 -mx-4 border-t border-border bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0">
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={!form.formState.isDirty || isSubmitting}
          >
            Discard changes
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Spinner label="Saving settings" /> : null}
            Save changes
          </Button>
        </div>
      </div>
    </form>
  )
}
