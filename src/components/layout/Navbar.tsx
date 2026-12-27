import { useState, type FormEvent } from 'react'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router'
import { openCartDrawer, selectCartCount } from "../../features/cart/cartSlice";
import { selectWishlistCount } from "../../features/wishlist/wishlistSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { Container } from "../ui/Container";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const cartCount = useAppSelector(selectCartCount)
  const wishlistCount = useAppSelector(selectWishlistCount)

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    setSearchOpen(false)
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`)
      setSearchQuery('')
    } else {
      navigate('/shop')
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-outline">
      <Container className="relative h-16 flex items-center justify-between">
        {/* Left: Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden h-9 w-9 inline-flex items-center justify-center text-primary hover:bg-surface-container rounded-full transition-colors duration-150 cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>

        {/* Brand: Centered on mobile, left-aligned on desktop */}
        <Link
          to="/"
          className="font-display text-2xl font-medium tracking-tight text-primary absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
        >
          MONO
        </Link>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8 text-sm"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `py-1 transition-colors duration-150 ${
                  isActive
                    ? "text-primary font-medium border-b-2 border-primary"
                    : "text-secondary-text hover:text-primary"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((prev) => !prev)}
            className="h-9 w-9 inline-flex items-center justify-center text-primary hover:bg-surface-container rounded-full transition-colors duration-150 cursor-pointer"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>

          {/* Desktop Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="hidden md:inline-flex relative h-9 w-9 items-center justify-center text-primary hover:bg-surface-container rounded-full transition-colors duration-150"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} />
            <span className="absolute top-0.5 right-0.5 h-4 min-w-4 px-1 rounded-full bg-primary text-on-primary text-[10px] font-semibold leading-none inline-flex items-center justify-center tabular-nums">
              {wishlistCount}
            </span>
          </Link>

          {/* Mobile Bag Icon with Lime Badge */}
          <button
            type="button"
            aria-label="Shopping bag"
            onClick={() => dispatch(openCartDrawer())}
            className="md:hidden relative h-9 w-9 inline-flex items-center justify-center text-primary hover:bg-surface-container rounded-full transition-colors duration-150 cursor-pointer"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
            <span className="absolute top-0.5 right-0.5 h-4 min-w-4 px-1 rounded-full bg-accent text-on-accent border border-primary text-[10px] font-semibold leading-none inline-flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          {/* Desktop Bag Button */}
          <button
            type="button"
            onClick={() => dispatch(openCartDrawer())}
            className="hidden md:inline-flex items-center gap-2 border border-outline-strong bg-surface px-3.5 py-2 text-xs font-medium text-primary hover:bg-surface-container transition-colors duration-150 tabular-nums cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </Container>

      {/* Inline Search Bar */}
      {searchOpen && (
        <div className="border-t border-outline bg-surface">
          <Container className="py-3">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2"
            >
              <Search
                className="w-4 h-4 text-secondary-text shrink-0"
                strokeWidth={1.75}
              />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search shirts, dresses, bags, eyewear..."
                aria-label="Search catalog"
                className="flex-1 h-9 bg-transparent text-sm text-on-surface placeholder:text-secondary-text focus:outline-none"
              />
              <button
                type="submit"
                className="h-9 px-4 bg-primary text-on-primary text-xs font-medium rounded-xs hover:bg-primary-hover transition-colors cursor-pointer"
              >
                Search
              </button>
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="h-9 w-9 inline-flex items-center justify-center text-secondary-text hover:text-primary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </Container>
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline bg-surface"
        >
          <Container className="py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `py-2.5 text-sm transition-colors duration-150 ${
                    isActive
                      ? "text-primary font-medium"
                      : "text-secondary-text hover:text-primary"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `py-2.5 text-sm transition-colors duration-150 ${
                  isActive
                    ? "text-primary font-medium"
                    : "text-secondary-text hover:text-primary"
                }`
              }
            >
              Wishlist ({wishlistCount})
            </NavLink>
          </Container>
        </nav>
      )}
    </header>
  );
}
