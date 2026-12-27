import { zodResolver } from '@hookform/resolvers/zod'
import { Info } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { z } from 'zod'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import {
  clearCart,
  selectCartItems,
  selectCartSubtotal,
} from '../features/cart/cartSlice'
import { addOrder } from '../features/orders/ordersSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  address: z.string().min(5, 'Please enter a street address'),
  city: z.string().min(2, 'Please enter a city'),
  postalCode: z.string().min(3, 'Please enter a postal code'),
  country: z.string().min(2, 'Please enter a country'),
})

type CheckoutFormValues = z.infer<typeof checkoutSchema>

function createOrderId(): string {
  return `MONO-${Date.now().toString().slice(-6)}`
}

export function CheckoutPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const items = useAppSelector(selectCartItems)
  const subtotal = useAppSelector(selectCartSubtotal)

  const shipping = subtotal >= 200 || subtotal === 0 ? 0 : 15
  const total = subtotal + shipping

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: '',
      email: '',
      address: '',
      city: '',
      postalCode: '',
      country: '',
    },
  })

  if (items.length === 0) {
    return (
      <Container as="section" className="py-16 md:py-24 text-center space-y-4">
        <h1 className="font-display text-2xl md:text-3xl font-medium text-on-background">
          Your bag is empty
        </h1>
        <p className="text-sm text-secondary-text">
          Add pieces to your bag before proceeding to checkout.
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

  function onSubmit(values: CheckoutFormValues) {
    const orderId = createOrderId()
    dispatch(
      addOrder({
        id: orderId,
        createdAt: new Date().toISOString(),
        customer: values,
        items,
        subtotal,
        shipping,
        total,
      }),
    )
    dispatch(clearCart())
    toast.success('Demo order placed!')
    navigate(`/order-confirmation?orderId=${orderId}`)
  }

  return (
    <Container as="section" className="py-10 md:py-16 space-y-8">
      <div className="border-b border-outline pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text mb-1">
          Demo Checkout
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-on-background">
          Shipping &amp; Order Details
        </h1>
      </div>

      {/* Demo Notice */}
      <div className="bg-surface-container-low border border-outline p-4 flex items-start gap-3 text-sm text-on-surface-muted">
        <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <p>
          <strong className="text-primary font-medium">Demo Store Notice:</strong>{' '}
          Payment is simulated. No real order is submitted and no private
          payment details are collected.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-7 bg-surface border border-outline rounded-xs p-6 space-y-5"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="fullName"
                className="block text-xs font-medium text-on-surface"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                {...register('fullName')}
                placeholder="Alex Lindqvist"
                className="w-full h-10 px-3 bg-surface border border-outline rounded-xs text-sm focus:outline-none focus:border-outline-strong"
              />
              {errors.fullName && (
                <p className="text-xs text-error">{errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-xs font-medium text-on-surface"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                {...register('email')}
                placeholder="alex@example.com"
                className="w-full h-10 px-3 bg-surface border border-outline rounded-xs text-sm focus:outline-none focus:border-outline-strong"
              />
              {errors.email && (
                <p className="text-xs text-error">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="address"
              className="block text-xs font-medium text-on-surface"
            >
              Street Address
            </label>
            <input
              id="address"
              type="text"
              {...register('address')}
              placeholder="Krukmakargatan 24"
              className="w-full h-10 px-3 bg-surface border border-outline rounded-xs text-sm focus:outline-none focus:border-outline-strong"
            />
            {errors.address && (
              <p className="text-xs text-error">{errors.address.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="city"
                className="block text-xs font-medium text-on-surface"
              >
                City
              </label>
              <input
                id="city"
                type="text"
                {...register('city')}
                placeholder="Stockholm"
                className="w-full h-10 px-3 bg-surface border border-outline rounded-xs text-sm focus:outline-none focus:border-outline-strong"
              />
              {errors.city && (
                <p className="text-xs text-error">{errors.city.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="postalCode"
                className="block text-xs font-medium text-on-surface"
              >
                Postal Code
              </label>
              <input
                id="postalCode"
                type="text"
                {...register('postalCode')}
                placeholder="118 51"
                className="w-full h-10 px-3 bg-surface border border-outline rounded-xs text-sm focus:outline-none focus:border-outline-strong"
              />
              {errors.postalCode && (
                <p className="text-xs text-error">
                  {errors.postalCode.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="country"
                className="block text-xs font-medium text-on-surface"
              >
                Country
              </label>
              <input
                id="country"
                type="text"
                {...register('country')}
                placeholder="Sweden"
                className="w-full h-10 px-3 bg-surface border border-outline rounded-xs text-sm focus:outline-none focus:border-outline-strong"
              />
              {errors.country && (
                <p className="text-xs text-error">{errors.country.message}</p>
              )}
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="accent"
              size="lg"
              disabled={isSubmitting}
              className="w-full border border-outline-strong"
            >
              Place Demo Order (${total.toFixed(2)})
            </Button>
          </div>
        </form>

        {/* Summary */}
        <aside className="lg:col-span-5 bg-surface border border-outline rounded-xs p-6 space-y-4">
          <h2 className="font-display text-lg font-medium text-on-surface">
            Order Summary
          </h2>

          <ul className="divide-y divide-outline max-h-72 overflow-y-auto">
            {items.map(({ product, quantity }) => (
              <li
                key={product.id}
                className="py-3 flex items-center justify-between gap-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-on-surface line-clamp-1">
                    {product.title}
                  </p>
                  <p className="text-xs text-secondary-text tabular-nums">
                    Qty {quantity}
                  </p>
                </div>
                <span className="font-medium tabular-nums shrink-0">
                  ${(product.price * quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-2 text-sm border-t border-outline pt-4">
            <div className="flex justify-between">
              <span className="text-secondary-text">Subtotal</span>
              <span className="tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary-text">Shipping</span>
              <span className="tabular-nums">
                {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-outline font-display text-lg font-medium">
              <span>Total</span>
              <span className="tabular-nums">${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </Container>
  )
}
