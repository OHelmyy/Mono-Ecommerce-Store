import { useState } from 'react'
import { Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { toast } from 'sonner'
import { ProductGrid } from '../components/product/ProductGrid'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { addToCart } from '../features/cart/cartSlice'
import {
  selectIsInWishlist,
  toggleWishlist,
} from '../features/wishlist/wishlistSlice'
import {
  useGetProductByIdQuery,
  useGetProductsByCategoryQuery,
} from '../services/productsApi'
import { useAppDispatch, useAppSelector } from '../store/hooks'

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const dispatch = useAppDispatch()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const {
    data: product,
    isLoading,
    isError,
    refetch,
  } = useGetProductByIdQuery(id ?? '', { skip: !id })

  const {
    data: relatedData,
    isLoading: isRelatedLoading,
    isError: isRelatedError,
  } = useGetProductsByCategoryQuery(
    { category: product?.category ?? '', limit: 5, skip: 0 },
    { skip: !product?.category },
  )

  const isInWishlist = useAppSelector(selectIsInWishlist(product?.id ?? -1))

  if (isLoading) {
    return (
      <Container as="section" className="py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse">
          <div className="lg:col-span-7 aspect-[4/5] bg-surface-container border border-outline" />
          <div className="lg:col-span-5 space-y-4">
            <div className="h-3 w-24 bg-surface-container" />
            <div className="h-8 w-3/4 bg-surface-container" />
            <div className="h-6 w-1/4 bg-surface-container" />
            <div className="h-24 w-full bg-surface-container" />
          </div>
        </div>
      </Container>
    )
  }

  if (isError || !product) {
    return (
      <Container as="section" className="py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-medium text-on-background">
          Product not found
        </h1>
        <p className="text-sm text-secondary-text">
          We couldn&apos;t load this piece. It may have been removed or is
          temporarily unavailable.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Retry
          </Button>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center h-8 px-3 text-xs font-medium bg-primary text-on-primary rounded-xs"
          >
            Back to Shop
          </Link>
        </div>
      </Container>
    )
  }

  const images = product.images?.length ? product.images : [product.thumbnail]
  const activeImage = images[selectedImage] ?? product.thumbnail
  const hasDiscount = product.discountPercentage >= 10
  const relatedProducts = (relatedData?.products ?? [])
    .filter((p) => p.id !== product.id)
    .slice(0, 4)

  function handleAddToBag() {
    if (!product) return
    dispatch(addToCart({ product, quantity }))
    toast.success(`Added ${quantity} × ${product.title} to your bag.`)
  }

  function handleSaveToWishlist() {
    if (!product) return
    dispatch(toggleWishlist(product))
    toast.success(
      isInWishlist
        ? `Removed ${product.title} from your wishlist.`
        : `Saved ${product.title} to your wishlist.`,
    )
  }

  return (
    <Container as="section" className="py-8 md:py-16 space-y-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text"
      >
        <Link to="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-primary transition-colors">
          Shop
        </Link>
        <span>/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-primary transition-colors"
        >
          {product.category.replace(/-/g, ' ')}
        </Link>
        <span>/</span>
        <span className="text-primary line-clamp-1">{product.title}</span>
      </nav>

      {/* Main Product Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-[4/5] bg-surface-container border border-outline rounded-xs overflow-hidden">
            <img
              src={activeImage}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {hasDiscount && (
              <span className="absolute top-3 left-3 bg-accent text-on-accent border border-outline-strong text-[11px] font-semibold uppercase tracking-[0.8px] px-2.5 py-1 tabular-nums">
                -{Math.round(product.discountPercentage)}%
              </span>
            )}
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`aspect-square bg-surface-container border rounded-xs overflow-hidden cursor-pointer transition-colors duration-150 ${
                    selectedImage === idx
                      ? 'border-outline-strong'
                      : 'border-outline hover:border-outline-strong'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 border-b border-outline pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text">
              {product.brand ?? product.category.replace(/-/g, ' ')}
            </p>
            <h1 className="font-display text-2xl md:text-4xl font-medium tracking-tight text-on-background">
              {product.title}
            </h1>

            <div className="flex items-center justify-between pt-2">
              <p className="text-xl font-medium text-on-background tabular-nums">
                ${product.price.toFixed(2)}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-secondary-text tabular-nums">
                <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                <span>{product.rating.toFixed(1)}</span>
                <span>·</span>
                <span>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-on-surface-muted">
            {product.description}
          </p>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium uppercase tracking-[0.8px] text-secondary-text">
                Quantity
              </span>
              <div className="inline-flex items-center border border-outline bg-surface rounded-xs">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-9 w-9 inline-flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock || 10, q + 1))
                  }
                  className="h-9 w-9 inline-flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="accent"
                size="lg"
                className="flex-1 border border-outline-strong"
                onClick={handleAddToBag}
                disabled={product.stock === 0}
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
                <span>Add to Bag</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSaveToWishlist}
                aria-label="Save to wishlist"
              >
                <Heart className="w-4 h-4" strokeWidth={1.75} />
                <span className="sm:hidden lg:inline">Wishlist</span>
              </Button>
            </div>
          </div>

          {/* Studio Specs */}
          <div className="border-t border-outline pt-6 space-y-2 text-xs text-secondary-text">
            <p>Complimentary express shipping on orders over $200.</p>
            <p>30-day returns &amp; exchanges on all unworn pieces.</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-outline pt-12 space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text mb-1">
              You May Also Like
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-on-background">
              Related Pieces
            </h2>
          </div>

          <ProductGrid
            products={relatedProducts}
            isLoading={isRelatedLoading}
            isError={isRelatedError}
            skeletonCount={4}
          />
        </div>
      )}
    </Container>
  )
}
