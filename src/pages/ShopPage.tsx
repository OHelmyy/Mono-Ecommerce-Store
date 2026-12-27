import { useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { ProductGrid } from '../components/product/ProductGrid'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import {
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
  useGetProductsQuery,
  useSearchProductsQuery,
  type ProductQueryParams,
} from '../services/productsApi'

const PAGE_SIZE = 12

type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'title-asc'
  | 'rating-desc'

function parseSort(sort: SortOption): Pick<ProductQueryParams, 'sortBy' | 'order'> {
  switch (sort) {
    case 'price-asc':
      return { sortBy: 'price', order: 'asc' }
    case 'price-desc':
      return { sortBy: 'price', order: 'desc' }
    case 'title-asc':
      return { sortBy: 'title', order: 'asc' }
    case 'rating-desc':
      return { sortBy: 'rating', order: 'desc' }
    default:
      return {}
  }
}

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category') ?? ''
  const query = searchParams.get('q') ?? ''
  const sort = (searchParams.get('sort') as SortOption) || 'featured'
  const page = Math.max(1, Number(searchParams.get('page') ?? '1') || 1)

  const [searchInput, setSearchInput] = useState(query)
  const [prevQuery, setPrevQuery] = useState(query)
  const debounceRef = useRef<number | null>(null)

  // Sync local input when URL `q` changes externally (e.g. from Navbar search)
  if (query !== prevQuery) {
    setPrevQuery(query)
    setSearchInput(query)
  }

  function handleSearchChange(value: string) {
    setSearchInput(value)
    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current)
    }
    debounceRef.current = window.setTimeout(() => {
      const trimmed = value.trim()
      const next = new URLSearchParams(searchParams)
      if (trimmed) {
        next.set('q', trimmed)
        next.delete('category')
      } else {
        next.delete('q')
      }
      next.set('page', '1')
      setSearchParams(next, { replace: true })
    }, 350)
  }

  const skip = (page - 1) * PAGE_SIZE
  const { sortBy, order } = parseSort(sort)
  const commonParams: ProductQueryParams = {
    limit: PAGE_SIZE,
    skip,
    sortBy,
    order,
  }

  const { data: categories = [] } = useGetCategoriesQuery()

  const searchResult = useSearchProductsQuery(
    { q: query, ...commonParams },
    { skip: !query },
  )
  const categoryResult = useGetProductsByCategoryQuery(
    { category, ...commonParams },
    { skip: Boolean(query) || !category },
  )
  const allResult = useGetProductsQuery(commonParams, {
    skip: Boolean(query) || Boolean(category),
  })

  const activeResult = query
    ? searchResult
    : category
      ? categoryResult
      : allResult

  const products = activeResult.data?.products ?? []
  const total = activeResult.data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams)
    if (value) {
      next.set(key, value)
    } else {
      next.delete(key)
    }
    if (key !== 'page') {
      next.set('page', '1')
    }
    if (key === 'category' && value) {
      next.delete('q')
    }
    setSearchParams(next)
  }

  function clearFilters() {
    setSearchInput('')
    setSearchParams({})
  }

  return (
    <Container as="section" className="py-10 md:py-16 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-on-surface-muted mb-1">
            MONO Catalog
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-on-background">
            {query
              ? `Search: "${query}"`
              : category
                ? category.replace(/-/g, ' ')
                : 'All Pieces'}
          </h1>
        </div>
        <p className="text-sm text-secondary-text tabular-nums">
          {total} {total === 1 ? 'item' : 'items'}
        </p>
      </div>

      {/* Controls: Search + Sort */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-secondary-text absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search pieces..."
            aria-label="Search products"
            className="w-full h-10 pl-10 pr-9 bg-surface border border-outline rounded-xs text-sm text-on-surface placeholder:text-secondary-text focus:outline-none focus:border-outline-strong"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-secondary-text hover:text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="sort-select"
            className="text-xs font-medium uppercase tracking-[0.8px] text-secondary-text whitespace-nowrap"
          >
            Sort
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="h-10 px-3 bg-surface border border-outline rounded-xs text-sm text-on-surface focus:outline-none focus:border-outline-strong cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="title-asc">Name: A to Z</option>
            <option value="rating-desc">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible">
        <button
          type="button"
          onClick={() => updateParam('category', '')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-xs border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
            !category && !query
              ? 'bg-primary text-on-primary border-primary'
              : 'bg-surface text-on-surface border-outline hover:border-outline-strong'
          }`}
        >
          All
        </button>

        {categories.slice(0, 10).map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => updateParam('category', cat.slug)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-xs border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              category === cat.slug
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface text-on-surface border-outline hover:border-outline-strong'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <ProductGrid
        products={products}
        isLoading={activeResult.isLoading || activeResult.isFetching}
        isError={activeResult.isError}
        onRetry={activeResult.refetch}
        onClearFilters={clearFilters}
        skeletonCount={PAGE_SIZE}
      />

      {/* Pagination */}
      {totalPages > 1 && !activeResult.isLoading && (
        <div className="pt-6 border-t border-outline flex items-center justify-between gap-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => updateParam('page', String(page - 1))}
          >
            Previous
          </Button>

          <span className="text-xs font-medium uppercase tracking-[0.8px] text-secondary-text tabular-nums">
            Page {page} of {totalPages}
          </span>

          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => updateParam('page', String(page + 1))}
          >
            Next
          </Button>
        </div>
      )}
    </Container>
  )
}
