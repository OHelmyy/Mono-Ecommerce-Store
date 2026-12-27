import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import {
  clearCart,
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartSubtotal,
  updateQuantity,
} from '../features/cart/cartSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

export function CartPage() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectCartItems)
  const count = useAppSelector(selectCartCount)
  const subtotal = useAppSelector(selectCartSubtotal)

  const shipping = subtotal >= 200 || subtotal === 0 ? 0 : 15
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <Container as="section" className="py-16 md:py-24 text-center space-y-4">
        <ShoppingBag
          className="w-10 h-10 text-secondary-text mx-auto"
          strokeWidth={1.25}
        />
        <h1 className="font-display text-2xl md:text-3xl font-medium text-on-background">
          Your shopping bag is empty
        </h1>
        <p className="text-sm text-secondary-text max-w-md mx-auto">
          Discover our curated garments and everyday objects to get started.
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
            Review Order
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-on-background tabular-nums">
            Shopping Bag ({count})
          </h1>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch(clearCart())}
        >
          Clear Bag
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Items */}
        <ul className="lg:col-span-8 divide-y divide-outline border-b border-outline">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="py-6 first:pt-0 flex gap-4 sm:gap-6">
              <Link
                to={`/product/${product.id}`}
                className="w-24 h-32 bg-surface-container border border-outline rounded-xs overflow-hidden shrink-0"
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </Link>

              <div className="flex-1 flex flex-col justify-between min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text">
                      {product.category.replace(/-/g, ' ')}
                    </p>
                    <Link
                      to={`/product/${product.id}`}
                      className="font-display text-base md:text-lg font-medium text-on-surface hover:underline line-clamp-1"
                    >
                      {product.title}
                    </Link>
                    <p className="text-xs text-secondary-text tabular-nums mt-0.5">
                      ${product.price.toFixed(2)} each
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove ${product.title}`}
                    onClick={() => dispatch(removeFromCart(product.id))}
                    className="text-secondary-text hover:text-error transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="inline-flex items-center border border-outline bg-surface rounded-xs">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            productId: product.id,
                            quantity: quantity - 1,
                          }),
                        )
                      }
                      className="h-8 w-8 inline-flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-xs font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            productId: product.id,
                            quantity: quantity + 1,
                          }),
                        )
                      }
                      className="h-8 w-8 inline-flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-sm md:text-base font-medium text-on-surface tabular-nums">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="lg:col-span-4 bg-surface border border-outline rounded-xs p-6 space-y-6">
          <h2 className="font-display text-lg font-medium text-on-surface">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm border-b border-outline pb-4">
            <div className="flex items-center justify-between">
              <span className="text-secondary-text">Subtotal</span>
              <span className="font-medium tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-secondary-text">Shipping</span>
              <span className="font-medium tabular-nums">
                {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.8px] text-secondary-text">
              Total
            </span>
            <span className="font-display text-xl font-medium text-on-surface tabular-nums">
              ${total.toFixed(2)}
            </span>
          </div>

          <Link
            to="/checkout"
            className="w-full inline-flex items-center justify-center h-12 px-6 bg-accent text-on-accent border border-outline-strong text-sm font-medium rounded-xs hover:bg-accent-hover transition-colors duration-150"
          >
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </Container>
  )
}
