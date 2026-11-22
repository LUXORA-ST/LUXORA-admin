import {
  MoreHorizontal,
  Pencil,
  Power,
  PowerOff,
  Trash2,
} from 'lucide-react'
import { Link } from '@tanstack/react-router'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu'
import { IconButton } from '#/components/ui/icon-button'
import type { Product } from '#/types/product'

interface ProductActionsMenuProps {
  product: Product
  onToggleStatus: (product: Product) => void
  onDelete: (product: Product) => void
  isUpdating?: boolean
}

export function ProductActionsMenu({
  product,
  onToggleStatus,
  onDelete,
  isUpdating = false,
}: ProductActionsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton
          label={`Open actions for ${product.name}`}
          variant="ghost"
          size="icon-sm"
          disabled={isUpdating}
        >
          <MoreHorizontal aria-hidden="true" className="size-4" />
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>
          <Link
            to="/dashboard/products/$productId"
            params={{ productId: product.id }}
          >
            <Pencil aria-hidden="true" className="size-4" />
            Edit product
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onToggleStatus(product)}>
          {product.status === 'active' ? (
            <>
              <PowerOff aria-hidden="true" className="size-4" />
              Deactivate
            </>
          ) : (
            <>
              <Power aria-hidden="true" className="size-4" />
              Activate
            </>
          )}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => onDelete(product)}
          className="text-danger data-[highlighted]:bg-danger-soft"
        >
          <Trash2 aria-hidden="true" className="size-4" />
          Delete product
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
