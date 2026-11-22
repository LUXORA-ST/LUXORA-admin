import type { ComponentProps } from 'react'
import { Tooltip as RadixTooltip } from 'radix-ui'
import { cn } from '#/lib/cn'

export const TooltipProvider = RadixTooltip.Provider
export const Tooltip = RadixTooltip.Root
export const TooltipTrigger = RadixTooltip.Trigger

export function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: ComponentProps<typeof RadixTooltip.Content>) {
  return (
    <RadixTooltip.Portal>
      <RadixTooltip.Content
        sideOffset={sideOffset}
        className={cn(
          'z-50 rounded-md bg-ink px-2 py-1 text-xs font-medium text-background shadow-md',
          className,
        )}
        {...props}
      />
    </RadixTooltip.Portal>
  )
}
