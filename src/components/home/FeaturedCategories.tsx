import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { Container } from '../ui/Container'

const categories = [
  {
    name: 'Menswear',
    count: 'Shirts & Tailoring',
    to: '/shop?category=mens-shirts',
    image: '/images/cat-menswear.jpg',
    alt: 'Architectural camel trench coat',
  },
  {
    name: 'Womenswear',
    count: 'Dresses & Tops',
    to: '/shop?category=womens-dresses',
    image: '/images/cat-womenswear.jpg',
    alt: 'Textured oatmeal merino wool knitwear',
  },
  {
    name: 'Bags & Leather',
    count: 'Structured Carry',
    to: '/shop?category=womens-bags',
    image: '/images/cat-bags.jpg',
    alt: 'Structured black leather crossbody bag and sunglasses',
  },
  {
    name: 'Eyewear',
    count: 'Sun & Optical',
    to: '/shop?category=sunglasses',
    image: '/images/cat-eyewear.jpg',
    alt: 'Matte stoneware carafe and brushed steel tray',
  },
]

export function FeaturedCategories() {
  return (
    <Container as="section" id="collections" className="py-12 md:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-on-surface-muted mb-1">
            Curated Departments
          </p>
          <h2 className="font-display text-2xl md:text-4xl font-medium tracking-tight text-on-background">
            Featured Categories
          </h2>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-1 text-sm font-medium text-on-background border-b border-outline-strong pb-0.5 hover:text-on-surface-muted transition-colors duration-150 self-start sm:self-auto"
        >
          <span>View All Categories</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6 items-stretch">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={category.to}
            className="group bg-surface border border-outline rounded-xs overflow-hidden flex flex-col justify-between hover:border-outline-strong transition-colors duration-150"
          >
            <div className="aspect-[3/4] overflow-hidden bg-surface-container">
              <img
                src={category.image}
                alt={category.alt}
                className="w-full h-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-4 flex items-center justify-between border-t border-outline">
              <div>
                <h3 className="font-display text-lg font-medium text-on-surface">
                  {category.name}
                </h3>
                <p className="text-[13px] text-on-surface-muted tabular-nums">
                  {category.count}
                </p>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-on-surface transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </div>
          </Link>
        ))}
      </div>
    </Container>
  )
}
