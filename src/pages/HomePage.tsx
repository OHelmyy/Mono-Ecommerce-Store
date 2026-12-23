import { EditorialBanner } from '../components/home/EditorialBanner'
import { FeaturedCategories } from '../components/home/FeaturedCategories'
import { HeroSection } from '../components/home/HeroSection'
import { NewsletterSection } from '../components/home/NewsletterSection'
import { ProductShowcase } from '../components/home/ProductShowcase'
import { useGetProductsQuery } from '../services/productsApi'

export function HomePage() {
  const { data, isLoading, isError, refetch } = useGetProductsQuery({ limit: 8 })

  const products = data?.products ?? []
  const newArrivals = products.slice(0, 4)
  const bestSellers = products.slice(4, 8)

  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <ProductShowcase
        id="new-arrivals"
        eyebrow="Just Landed"
        title="New Arrivals"
        products={newArrivals}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        className="bg-surface-container-low"
      />
      <EditorialBanner />
      <ProductShowcase
        eyebrow="Most Requested"
        title="Best Sellers"
        products={bestSellers}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
      />
      <NewsletterSection />
    </>
  )
}
