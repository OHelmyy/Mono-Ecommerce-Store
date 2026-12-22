import { useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { Link, NavLink } from "react-router";
import { Container } from "../ui/Container";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
              2
            </span>
          </Link>

          {/* Mobile Bag Icon with Lime Badge */}
          <Link
            to="/cart"
            aria-label="Shopping bag"
            className="md:hidden relative h-9 w-9 inline-flex items-center justify-center text-primary hover:bg-surface-container rounded-full transition-colors duration-150"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
            <span className="absolute top-0.5 right-0.5 h-4 min-w-4 px-1 rounded-full bg-accent text-on-accent border border-primary text-[10px] font-semibold leading-none inline-flex items-center justify-center tabular-nums">
              2
            </span>
          </Link>

          {/* Desktop Bag Button */}
          <Link
            to="/cart"
            className="hidden md:inline-flex items-center gap-2 border border-outline-strong bg-surface px-3.5 py-2 text-xs font-medium text-primary hover:bg-surface-container transition-colors duration-150 tabular-nums"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            <span>Bag (2)</span>
          </Link>
        </div>
      </Container>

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
              Wishlist (2)
            </NavLink>
          </Container>
        </nav>
      )}
    </header>
  );
}
