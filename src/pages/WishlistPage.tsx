import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router'
import { toast } from 'sonner'
import { ProductCard } from '../components/product/ProductCard'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { addToCart } from '../features/cart/cartSlice'
import {
  clearWishlist,
  selectWishlistItems,
} from '../features/wishlist/wishlistSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

export function WishlistPage() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectWishlistItems)

  if (items.length === 0) {
    return (
      <Container as="section" className="py-16 md:py-24 text-center space-y-4">
        <Heart
          className="w-10 h-10 text-secondary-text mx-auto"
          strokeWidth={1.25}
        />
        <h1 className="font-display text-2xl md:text-3xl font-medium text-on-background">
          Your wishlist is empty
        </h1>
        <p className="text-sm text-secondary-text max-w-md mx-auto">
          Save pieces you love while browsing to keep track of them here.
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
            Saved Pieces
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-on-background tabular-nums">
            Wishlist ({items.length})
          </h1>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch(clearWishlist())}
        >
          Clear Wishlist
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
        {items.map((product) => (
          <div key={product.id} className="flex flex-col gap-2">
            <ProductCard product={product} />
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                dispatch(addToCart({ product, quantity: 1 }))
                toast.success(`Added ${product.title} to your bag.`)
              }}
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Move to Bag</span>
            </Button>
          </div>
        ))}
      </div>
    </Container>
  )
}
