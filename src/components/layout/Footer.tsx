import { Camera, Globe, Play } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { useGetCategoriesQuery } from '../../services/productsApi'
import { Container } from '../ui/Container'

const clientCareLinks = [
  { to: '/shipping', label: 'Shipping & Returns' },
  { to: '/size-guide', label: 'Size & Fit Guide' },
  { to: '/material-care', label: 'Material Care' },
  { to: '/contact', label: 'Contact Studio' },
]

const socialLinks = [
  { label: 'Instagram', href: '#instagram', Icon: Camera },
  { label: 'Website', href: '#studio', Icon: Globe },
  { label: 'YouTube', href: '#youtube', Icon: Play },
]

export default function Footer() {
  const { pathname } = useLocation()
  const { data: categories = [] } = useGetCategoriesQuery()

  const dynamicShopLinks = [
    { to: '/shop', label: 'All Pieces' },
    ...categories.slice(0, 4).map((cat) => ({
      to: `/shop?category=${encodeURIComponent(cat.slug)}`,
      label: cat.name,
    })),
  ]

  const isCart = pathname.startsWith('/cart')
  const isMinimal =
    pathname.startsWith('/checkout') ||
    pathname.startsWith('/order-confirmation') ||
    pathname.startsWith('/orders') ||
    pathname.startsWith('/profile') ||
    pathname.startsWith('/account')

  if (isMinimal) {
    return (
      <footer className="border-t border-outline bg-background py-8">
        <Container className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Link
            to="/"
            className="font-display text-lg font-medium tracking-tight text-primary"
          >
            MONO
          </Link>
          <p className="text-[11px] font-medium uppercase tracking-[0.8px] text-secondary-text">
            © 2026 MONO STUDIO AB · Portfolio project by Omar Helmy
          </p>
        </Container>
      </footer>
    )
  }

  if (isCart) {
    return (
      <footer className="border-t border-outline bg-background py-10">
        <Container className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Link
              to="/"
              className="inline-block font-display text-lg font-medium tracking-tight text-primary"
            >
              MONO
            </Link>
            <p className="text-sm text-secondary-text">
              Everyday pieces. Distinctive living.
            </p>
            <p className="pt-2 text-[11px] font-medium uppercase tracking-[0.8px] text-secondary-text">
              © 2026 MONO STUDIO AB · Portfolio project by Omar Helmy
            </p>
          </div>

          <p className="text-sm text-secondary-text">
            Complimentary express shipping &amp; 30-day returns on all orders.
          </p>
        </Container>
      </footer>
    )
  }

  return (
    <footer className="border-t border-outline bg-background py-10 md:py-16">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-2 max-w-xs">
              <Link
                to="/"
                className="inline-block font-display text-lg font-medium tracking-tight text-primary"
              >
                MONO
              </Link>
              <p className="text-sm leading-relaxed text-secondary-text">
                Everyday pieces. Distinctive living. Independent fashion &amp;
                lifestyle studio.
              </p>
            </div>

            <p className="hidden lg:block text-[11px] font-medium uppercase tracking-[0.8px] text-secondary-text">
              © 2026 MONO STUDIO AB · Portfolio project by Omar Helmy · ALL
              RIGHTS RESERVED.
            </p>
          </div>

          {/* Shop */}
          <div className="col-span-1 lg:col-span-2 space-y-3 lg:space-y-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text">
              SHOP
            </h2>
            <ul className="space-y-2.5 text-sm text-primary">
              {dynamicShopLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-secondary-text transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Care */}
          <div className="col-span-1 lg:col-span-2 space-y-3 lg:space-y-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text">
              CLIENT CARE
            </h2>
            <ul className="space-y-2.5 text-sm text-primary">
              {clientCareLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-secondary-text transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="col-span-2 lg:col-span-3 space-y-3 lg:space-y-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text">
              CONNECT
            </h2>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="h-9 w-9 inline-flex items-center justify-center border border-outline bg-surface text-primary hover:border-outline-strong transition-colors duration-150"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                </a>
              ))}
            </div>
            <p className="text-sm text-secondary-text">Cairo, Egypt</p>
          </div>
        </div>

        <p className="lg:hidden mt-6 pt-4 border-t border-outline text-[11px] font-medium uppercase tracking-[0.8px] text-secondary-text">
          © 2026 MONO STUDIO AB · Portfolio project by Omar Helmy
        </p>
      </Container>
    </footer>
  )
}
