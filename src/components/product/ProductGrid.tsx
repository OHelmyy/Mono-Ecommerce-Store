import type { Product } from '../../types/product'
import { Button } from '../ui/Button'
import { ProductCard } from './ProductCard'
import { ProductSkeleton } from './ProductSkeleton'

interface ProductGridProps {
  products: Product[]
  isLoading: boolean
  isError: boolean
  onRetry?: () => void
  onClearFilters?: () => void
  skeletonCount?: number
}

export function ProductGrid({
  products,
  isLoading,
  isError,
  onRetry,
  onClearFilters,
  skeletonCount = 8,
}: ProductGridProps) {
  if (isLoading) {
    return <ProductSkeleton count={skeletonCount} />
  }

  if (isError) {
    return (
      <div className="bg-surface border border-outline p-8 md:p-12 text-center space-y-3">
        <p className="text-sm text-on-surface-muted">
          Unable to load products right now. Please try again.
        </p>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry}>
            Retry
          </Button>
        )}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="bg-surface border border-outline p-8 md:p-12 text-center space-y-3">
        <p className="font-display text-lg font-medium text-on-surface">
          No pieces found
        </p>
        <p className="text-sm text-on-surface-muted">
          No products match your current search or category filters.
        </p>
        {onClearFilters && (
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            Clear Filters
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
