import { Bell } from 'lucide-react'
import { IconButton } from '#/components/ui/icon-button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '#/components/ui/popover'

export function NotificationsPopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <IconButton label="Notifications" variant="ghost" size="icon-sm">
          <Bell aria-hidden="true" className="size-5" />
        </IconButton>
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg text-ink">Notifications</h2>
          <span className="rounded-full bg-background-deep px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-ink-muted">
            0 new
          </span>
        </div>
        <div className="mt-4 rounded-lg border border-dashed border-border bg-background-deep/60 p-4 text-center">
          <p className="text-sm font-semibold text-ink">You are all caught up</p>
          <p className="mt-1 text-xs leading-5 text-ink-muted">
            Product and collection updates will appear here.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}
