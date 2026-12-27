import { CheckCircle2 } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { Container } from '../components/ui/Container'
import { selectOrderById } from '../features/orders/ordersSlice'
import { useAppSelector } from '../store/hooks'

export function OrderConfirmationPage() {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('orderId') ?? ''
  const order = useAppSelector(selectOrderById(orderId))

  if (!order) {
    return (
      <Container as="section" className="py-16 md:py-24 text-center space-y-4">
        <h1 className="font-display text-2xl md:text-3xl font-medium text-on-background">
          Order not found
        </h1>
        <p className="text-sm text-secondary-text">
          We couldn&apos;t find that demo order record.
        </p>
        <Link
          to="/orders"
          className="inline-flex items-center justify-center h-10 px-5 bg-primary text-on-primary text-sm font-medium rounded-xs"
        >
          View Order History
        </Link>
      </Container>
    )
  }

  return (
    <Container as="section" className="py-12 md:py-20">
      <div className="max-w-2xl mx-auto bg-surface border border-outline rounded-xs p-6 md:p-10 space-y-8">
        <div className="space-y-3 border-b border-outline pb-6">
          <span className="inline-flex items-center gap-2 bg-accent text-on-accent border border-outline-strong text-[11px] font-semibold uppercase tracking-[0.8px] px-2.5 py-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Demo Order Confirmed
          </span>
          <h1 className="font-display text-2xl md:text-4xl font-medium tracking-tight text-on-surface">
            Thank you, {order.customer.fullName}.
          </h1>
          <p className="text-sm text-secondary-text tabular-nums">
            Order <strong className="text-primary">{order.id}</strong> ·{' '}
            {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>

        <ul className="divide-y divide-outline">
          {order.items.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="py-3 flex items-center justify-between text-sm"
            >
              <span>
                {product.title}{' '}
                <span className="text-secondary-text tabular-nums">
                  × {quantity}
                </span>
              </span>
              <span className="font-medium tabular-nums">
                ${(product.price * quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>

        <div className="border-t border-outline pt-4 flex items-center justify-between font-display text-lg font-medium">
          <span>Total</span>
          <span className="tabular-nums">${order.total.toFixed(2)}</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            to="/orders"
            className="w-full sm:flex-1 inline-flex items-center justify-center min-h-11 px-5 py-3 bg-surface border border-outline-strong text-on-surface text-sm font-medium rounded-xs hover:bg-surface-container transition-colors"
          >
            View Order History
          </Link>
          <Link
            to="/shop"
            className="w-full sm:flex-1 inline-flex items-center justify-center min-h-11 px-5 py-3 bg-primary text-on-primary text-sm font-medium rounded-xs hover:bg-primary-hover transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </Container>
  )
}
