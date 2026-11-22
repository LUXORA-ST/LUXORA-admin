import { Check } from 'lucide-react'
import { Input } from '#/components/ui/input'
import { getContrastTextColor } from '#/lib/get-contrast-text-color'
import { cn } from '#/lib/cn'

const presets = [
  '#F3EDE4',
  '#60394B',
  '#C99A9A',
  '#C5A36B',
  '#E4CACA',
  '#EAE5DF',
  '#FFFFFF',
  '#292524',
]

interface ColorPickerProps {
  id?: string
  value: string
  onChange: (value: string) => void
  error?: string
}

export function ColorPicker({
  id,
  value,
  onChange,
  error,
}: ColorPickerProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : '#F3EDE4'}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Choose collection background colour"
          className="size-10 shrink-0 cursor-pointer rounded-lg border border-border bg-surface p-1"
        />
        <Input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          maxLength={7}
          placeholder="#F3EDE4"
          className="font-mono uppercase"
          aria-invalid={Boolean(error)}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => {
          const selected = value.toLowerCase() === preset.toLowerCase()
          return (
            <button
              key={preset}
              type="button"
              aria-label={`Use ${preset}`}
              aria-pressed={selected}
              onClick={() => onChange(preset)}
              className={cn(
                'flex size-8 items-center justify-center rounded-full border transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
                selected ? 'border-ink/40' : 'border-border',
              )}
              style={{ backgroundColor: preset }}
            >
              {selected ? (
                <Check
                  aria-hidden="true"
                  className="size-3.5"
                  style={{ color: getContrastTextColor(preset) }}
                />
              ) : null}
            </button>
          )
        })}
      </div>

      {error ? (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
