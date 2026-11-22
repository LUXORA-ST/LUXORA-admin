import { AlertCircle } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { ColorPicker } from '#/components/collections/color-picker'
import { FormField } from '#/components/ui/form-field'
import { Input } from '#/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { Switch } from '#/components/ui/switch'
import { Textarea } from '#/components/ui/textarea'
import { getContrastTextColor } from '#/lib/get-contrast-text-color'
import { collectionFormSchema } from '#/schemas/collection-schema'
import type {
  Collection,
  CollectionFormValues,
  CollectionInput,
} from '#/types/collection'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

interface CollectionFormProps {
  collection?: Collection
  nextOrder: number
  formId?: string
  onSubmit: (values: CollectionInput) => void
  isSubmitting: boolean
  error?: string
}

function getDefaultValues(
  collection: Collection | undefined,
  nextOrder: number,
): CollectionFormValues {
  const now = new Date()

  if (collection) {
    return {
      title: collection.title,
      description: collection.description ?? '',
      month: collection.month,
      year: collection.year,
      backgroundColor: collection.backgroundColor,
      displayOrder: collection.displayOrder,
      isActive: collection.isActive,
    }
  }

  return {
    title: '',
    description: '',
    month: now.getMonth() + 1,
    year: now.getFullYear(),
    backgroundColor: '#F3EDE4',
    displayOrder: nextOrder,
    isActive: true,
  }
}

export function CollectionForm({
  collection,
  nextOrder,
  formId = 'collection-form',
  onSubmit,
  isSubmitting,
  error,
}: CollectionFormProps) {
  const form = useForm<CollectionFormValues>({
    resolver: zodResolver(collectionFormSchema),
    defaultValues: getDefaultValues(collection, nextOrder),
  })

  const title = form.watch('title')
  const description = form.watch('description')
  const backgroundColor = form.watch('backgroundColor')
  const month = form.watch('month')
  const year = form.watch('year')
  const textColor = getContrastTextColor(backgroundColor)
  const monthLabel = MONTHS[Math.min(Math.max(month, 1), 12) - 1]

  return (
    <form
      id={formId}
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-5"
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

      <div
        className="rounded-xl p-5"
        style={{ backgroundColor }}
      >
        <p
          className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] opacity-70"
          style={{ color: textColor }}
        >
          {monthLabel} {year}
        </p>
        <p
          className="mt-1 font-display text-2xl leading-tight"
          style={{ color: textColor }}
        >
          {title.trim() || 'Collection title'}
        </p>
        <p
          className="mt-1.5 line-clamp-2 text-sm leading-6 opacity-75"
          style={{ color: textColor }}
        >
          {description.trim() || 'A short description of the edit.'}
        </p>
      </div>

      <FormField
        label="Collection title"
        htmlFor="collection-title"
        error={form.formState.errors.title?.message}
        required
      >
        <Input
          id="collection-title"
          placeholder="e.g. The Evening Edit"
          aria-invalid={Boolean(form.formState.errors.title)}
          {...form.register('title')}
        />
      </FormField>

      <FormField
        label="Description"
        htmlFor="collection-description"
        error={form.formState.errors.description?.message}
        description={`${description.length}/300 characters`}
      >
        <Textarea
          id="collection-description"
          placeholder="Describe the mood and pieces in this collection."
          rows={3}
          maxLength={300}
          aria-invalid={Boolean(form.formState.errors.description)}
          {...form.register('description')}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Month"
          htmlFor="collection-month"
          error={form.formState.errors.month?.message}
          description="Internal only — customers see the title."
          required
        >
          <Controller
            control={form.control}
            name="month"
            render={({ field }) => (
              <Select
                value={String(field.value)}
                onValueChange={(value) => field.onChange(Number(value))}
              >
                <SelectTrigger
                  id="collection-month"
                  aria-invalid={Boolean(form.formState.errors.month)}
                >
                  <SelectValue placeholder="Choose a month" />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((label, index) => (
                    <SelectItem key={label} value={String(index + 1)}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>

        <FormField
          label="Year"
          htmlFor="collection-year"
          error={form.formState.errors.year?.message}
          required
        >
          <Input
            id="collection-year"
            type="number"
            inputMode="numeric"
            min={2000}
            max={2100}
            step={1}
            aria-invalid={Boolean(form.formState.errors.year)}
            {...form.register('year', { valueAsNumber: true })}
          />
        </FormField>
      </div>

      <FormField
        label="Background colour"
        htmlFor="collection-color"
        error={form.formState.errors.backgroundColor?.message}
        description="Used behind the collection title on the storefront."
        required
      >
        <Controller
          control={form.control}
          name="backgroundColor"
          render={({ field }) => (
            <ColorPicker
              id="collection-color"
              value={field.value}
              onChange={field.onChange}
              error={form.formState.errors.backgroundColor?.message}
            />
          )}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Display order"
          htmlFor="collection-order"
          error={form.formState.errors.displayOrder?.message}
          description="Lower numbers appear first."
          required
        >
          <Input
            id="collection-order"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            aria-invalid={Boolean(form.formState.errors.displayOrder)}
            {...form.register('displayOrder', { valueAsNumber: true })}
          />
        </FormField>

        <Controller
          control={form.control}
          name="isActive"
          render={({ field }) => (
            <div className="flex items-center justify-between gap-4 self-end rounded-lg border border-border bg-background-deep/40 p-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">Visible</p>
                <p className="mt-0.5 text-xs leading-5 text-ink-muted">
                  {field.value
                    ? 'Shown on the storefront.'
                    : 'Hidden from shoppers.'}
                </p>
              </div>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                aria-label="Collection is visible"
                disabled={isSubmitting}
              />
            </div>
          )}
        />
      </div>
    </form>
  )
}
