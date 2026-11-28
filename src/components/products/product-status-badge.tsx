import { Badge } from '#/components/ui/badge'
import type { ProductStatus } from '#/types/product'

export function ProductStatusBadge({ status }: { status: ProductStatus }) {
  return (
    <Badge tone={status === 'active' ? 'success' : 'warning'}>
      {status === 'active' ? 'Active' : 'Inactive'}
    </Badge>
  )
}
