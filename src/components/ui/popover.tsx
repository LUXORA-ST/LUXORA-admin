import type { ComponentProps } from 'react'
import { Popover as RadixPopover } from 'radix-ui'
import { cn } from '#/lib/cn'

export const Popover = RadixPopover.Root
export const PopoverTrigger = RadixPopover.Trigger

export function PopoverContent({
  className,
  align = 'end',
  sideOffset = 8,
  ...props
}: ComponentProps<typeof RadixPopover.Content>) {
  return (
    <RadixPopover.Portal>
      <RadixPopover.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-50 w-72 rounded-xl border border-border bg-surface p-4 shadow-float focus:outline-none',
          className,
        )}
        {...props}
      />
    </RadixPopover.Portal>
  )
}
