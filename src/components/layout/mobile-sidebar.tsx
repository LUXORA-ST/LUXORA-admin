import { Sheet } from '#/components/ui/sheet'
import { SidebarContent } from '#/components/layout/sidebar'
import type { AdminUser } from '#/types/admin'

interface MobileSidebarProps {
  user: AdminUser
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileSidebar({
  user,
  open,
  onOpenChange,
}: MobileSidebarProps) {
  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      side="left"
      title="Menu"
      description="Manage your LUXORA store."
      className="bg-sidebar"
      bodyClassName="p-0"
    >
      <SidebarContent
        user={user}
        showLogo={false}
        onNavigate={() => onOpenChange(false)}
        className="min-h-full"
      />
    </Sheet>
  )
}
