import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link } from 'react-router'
import {
  closeCartDrawer,
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartSubtotal,
  selectIsCartDrawerOpen,
  updateQuantity,
} from '../../features/cart/cartSlice'
import { useAppDispatch, useAppSelector } from '../../store/hooks'

export function CartDrawer() {
  const dispatch = useAppDispatch()
  const isOpen = useAppSelector(selectIsCartDrawerOpen)
  const items = useAppSelector(selectCartItems)
  const count = useAppSelector(selectCartCount)
  const subtotal = useAppSelector(selectCartSubtotal)

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Scrim */}
      <div
        className="fixed inset-0 bg-[#171717]/40"
        onClick={() => dispatch(closeCartDrawer())}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-surface border-l border-outline flex flex-col h-full">
        {/* Header */}
        <div className="px-6 h-16 border-b border-outline flex items-center justify-between">
          <h2
            id="cart-drawer-title"
            className="font-display text-lg font-medium text-on-surface tabular-nums"
          >
            Shopping Bag ({count})
          </h2>
          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={() => dispatch(closeCartDrawer())}
            className="h-9 w-9 inline-flex items-center justify-center text-primary hover:bg-surface-container rounded-full transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <ShoppingBag
                className="w-10 h-10 text-secondary-text"
                strokeWidth={1.25}
              />
              <div className="space-y-1">
                <p className="font-display text-lg font-medium text-on-surface">
                  Your bag is empty
                </p>
                <p className="text-sm text-secondary-text">
                  Explore our seasonal pieces and everyday essentials.
                </p>
              </div>
              <Link
                to="/shop"
                onClick={() => dispatch(closeCartDrawer())}
                className="inline-flex items-center justify-center px-5 py-2.5 bg-primary text-on-primary text-xs font-medium rounded-xs hover:bg-primary-hover transition-colors duration-150"
              >
                Explore Shop
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-outline">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                  <Link
                    to={`/product/${product.id}`}
                    onClick={() => dispatch(closeCartDrawer())}
                    className="w-20 h-24 bg-surface-container border border-outline rounded-xs overflow-hidden shrink-0"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${product.id}`}
                        onClick={() => dispatch(closeCartDrawer())}
                        className="font-display text-sm font-medium text-on-surface line-clamp-1 hover:underline"
                      >
                        {product.title}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Remove ${product.title}`}
                        onClick={() => dispatch(removeFromCart(product.id))}
                        className="text-secondary-text hover:text-error transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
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
                          className="h-7 w-7 inline-flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums">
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
                          className="h-7 w-7 inline-flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="text-sm font-medium text-on-surface tabular-nums">
                        ${(product.price * quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-outline bg-surface-container-low space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.8px] text-secondary-text">
                Subtotal
              </span>
              <span className="font-display text-lg font-medium text-on-surface tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={() => dispatch(closeCartDrawer())}
                className="inline-flex items-center justify-center h-11 px-4 bg-surface border border-outline-strong text-on-surface text-xs font-medium rounded-xs hover:bg-surface-container transition-colors duration-150"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={() => dispatch(closeCartDrawer())}
                className="inline-flex items-center justify-center h-11 px-4 bg-accent border border-outline-strong text-on-accent text-xs font-medium rounded-xs hover:bg-accent-hover transition-colors duration-150"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
