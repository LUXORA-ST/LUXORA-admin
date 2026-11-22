import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/products')({
  component: ProductsLayout,
  staticData: { title: 'Products' },
})

function ProductsLayout() {
  return <Outlet />
}
