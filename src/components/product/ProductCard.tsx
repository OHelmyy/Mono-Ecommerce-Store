import { Heart } from 'lucide-react'
import { Link } from 'react-router'
import { toast } from 'sonner'
import {
  selectIsInWishlist,
  toggleWishlist,
} from '../../features/wishlist/wishlistSlice'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import type { Product } from '../../types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch()
  const isInWishlist = useAppSelector(selectIsInWishlist(product.id))
  const hasDiscount = product.discountPercentage >= 10

  function handleWishlistToggle() {
    dispatch(toggleWishlist(product))
    toast.success(
      isInWishlist
        ? `Removed ${product.title} from wishlist.`
        : `Saved ${product.title} to wishlist.`,
    )
  }

  return (
    <article className="group bg-surface border border-outline rounded-xs overflow-hidden flex flex-col hover:border-outline-strong transition-colors duration-150">
      <div className="relative aspect-[3/4] bg-surface-container overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-accent text-on-accent border border-outline-strong text-[11px] font-semibold uppercase tracking-[0.8px] px-2 py-0.5 tabular-nums">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlistToggle}
          aria-label={
            isInWishlist
              ? `Remove ${product.title} from wishlist`
              : `Save ${product.title} to wishlist`
          }
          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-surface/90 border border-outline flex items-center justify-center text-on-surface hover:border-outline-strong transition-colors duration-150 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${isInWishlist ? 'fill-primary text-primary' : ''}`}
            strokeWidth={1.75}
          />
        </button>
      </div>

      <Link
        to={`/product/${product.id}`}
        className="p-4 flex flex-col gap-1 border-t border-outline flex-1 justify-between"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-on-surface-muted">
            {product.category.replace(/-/g, ' ')}
          </p>
          <h3 className="font-display text-base font-medium text-on-surface line-clamp-1 mt-0.5">
            {product.title}
          </h3>
        </div>

        <p className="text-sm font-medium text-on-surface tabular-nums pt-2">
          ${product.price.toFixed(2)}
        </p>
      </Link>
    </article>
  )
}
