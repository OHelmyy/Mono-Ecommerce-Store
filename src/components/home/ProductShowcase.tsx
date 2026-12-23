import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Product } from '../../types/product'
import { ProductCard } from '../product/ProductCard'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

interface ProductShowcaseProps {
  id?: string
  eyebrow: string
  title: string
  viewAllTo?: string
  products: Product[]
  isLoading: boolean
  isError: boolean
  onRetry?: () => void
  className?: string
}

export function ProductShowcase({
  id,
  eyebrow,
  title,
  viewAllTo = '/shop',
  products,
  isLoading,
  isError,
  onRetry,
  className = '',
}: ProductShowcaseProps) {
  return (
    <section id={id} className={`border-t border-outline ${className}`.trim()}>
      <Container className="py-12 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-on-surface-muted mb-1">
              {eyebrow}
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-medium tracking-tight text-on-background">
              {title}
            </h2>
          </div>

          <Link
            to={viewAllTo}
            className="inline-flex items-center gap-1 text-sm font-medium text-on-background border-b border-outline-strong pb-0.5 hover:text-on-surface-muted transition-colors duration-150 self-start sm:self-auto"
          >
            <span>View All</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>

        {isLoading && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="bg-surface border border-outline rounded-xs overflow-hidden animate-pulse"
              >
                <div className="aspect-[3/4] bg-surface-container" />
                <div className="p-4 space-y-2 border-t border-outline">
                  <div className="h-3 w-16 bg-surface-container" />
                  <div className="h-4 w-3/4 bg-surface-container" />
                  <div className="h-4 w-1/4 bg-surface-container pt-2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && !isLoading && (
          <div className="bg-surface border border-outline p-8 text-center space-y-3">
            <p className="text-sm text-on-surface-muted">
              Unable to load products right now. Please try again.
            </p>
            {onRetry && (
              <Button variant="outline" size="sm" onClick={onRetry}>
                Retry
              </Button>
            )}
          </div>
        )}

        {!isLoading && !isError && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}
