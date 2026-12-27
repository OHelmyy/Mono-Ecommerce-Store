import { Package } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { clearOrders, selectOrders } from '../features/orders/ordersSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

export function OrdersPage() {
  const dispatch = useAppDispatch()
  const orders = useAppSelector(selectOrders)

  if (orders.length === 0) {
    return (
      <Container as="section" className="py-16 md:py-24 text-center space-y-4">
        <Package
          className="w-10 h-10 text-secondary-text mx-auto"
          strokeWidth={1.25}
        />
        <h1 className="font-display text-2xl md:text-3xl font-medium text-on-background">
          No orders yet
        </h1>
        <p className="text-sm text-secondary-text max-w-md mx-auto">
          Your completed demo orders will appear here and persist in your
          browser.
        </p>
        <div className="pt-2">
          <Link
            to="/shop"
            className="inline-flex items-center justify-center h-11 px-6 bg-primary text-on-primary text-sm font-medium rounded-xs hover:bg-primary-hover transition-colors duration-150"
          >
            Explore Shop
          </Link>
        </div>
      </Container>
    )
  }

  return (
    <Container as="section" className="py-10 md:py-16 space-y-8">
      <div className="flex items-end justify-between border-b border-outline pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text mb-1">
            Local History
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-on-background tabular-nums">
            Orders ({orders.length})
          </h1>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch(clearOrders())}
        >
          Clear History
        </Button>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <article
            key={order.id}
            className="bg-surface border border-outline rounded-xs p-6 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-outline pb-4">
              <div>
                <p className="font-display text-base font-medium text-on-surface tabular-nums">
                  {order.id}
                </p>
                <p className="text-xs text-secondary-text">
                  {new Date(order.createdAt).toLocaleString()} ·{' '}
                  {order.customer.fullName}
                </p>
              </div>
              <p className="font-display text-lg font-medium text-on-surface tabular-nums">
                ${order.total.toFixed(2)}
              </p>
            </div>

            <ul className="space-y-1.5 text-sm text-on-surface-muted">
              {order.items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between"
                >
                  <span>
                    {product.title} x {quantity}
                  </span>
                  <span className="tabular-nums">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Container>
  )
}
