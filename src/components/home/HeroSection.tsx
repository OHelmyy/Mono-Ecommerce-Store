import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Container } from '../ui/Container'

export function HeroSection() {
  return (
    <section className="border-b border-outline">
      <Container className="py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Editorial Copy & Specs */}
        <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between py-2 lg:pr-6">
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.8px] text-on-surface-muted">
              <span
                className="w-2 h-2 rounded-full bg-accent border border-outline-strong"
                aria-hidden="true"
              />
              Autumn / Winter 2026 Lookbook
            </span>

            <h1 className="font-display text-[32px] leading-[36px] tracking-[-0.8px] lg:text-[72px] lg:leading-[76px] lg:tracking-[-2px] font-medium text-on-background text-balance">
              Everyday pieces. Distinctive living.
            </h1>

            <p className="text-base leading-6 text-on-surface-muted max-w-prose text-pretty">
              Architectural silhouettes, heavyweight organic textiles, and
              tactile objects designed for unhurried daily rituals.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-on-accent rounded-xs border border-outline-strong hover:bg-accent-hover transition-colors duration-150 text-sm font-medium tracking-[0.2px] whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>

              <a
                href="#new-arrivals"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-surface text-on-surface rounded-xs border border-outline-strong hover:bg-surface-container transition-colors duration-150 text-sm font-medium tracking-[0.2px] whitespace-nowrap"
              >
                New Arrivals
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-outline grid grid-cols-3 gap-4 mt-8 lg:mt-0">
            <div>
              <p className="font-display text-lg font-medium text-on-background tabular-nums">
                320gsm
              </p>
              <p className="text-[13px] text-on-surface-muted">
                Organic cotton
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-medium text-on-background tabular-nums">
                48 pcs
              </p>
              <p className="text-[13px] text-on-surface-muted">
                Small-batch run
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-medium text-on-background">
                Stockholm
              </p>
              <p className="text-[13px] text-on-surface-muted">
                Studio designed
              </p>
            </div>
          </div>
        </div>

        {/* Right: Hero Image + Featured Silhouette Card */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[560px] bg-surface-container border border-outline rounded-xs overflow-hidden group">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrBbEExC9VVOxstUYlypWqlridkRfv6WfbTRSoEUB6PaCcIXD6CZCMnbog54o4U0THBmefgX4waI2PxPNzhhFyYjsYMIj75gQs5Nxp3EcEUnJFgSF93p2e8D5OD7_C4QEZxGoAqXFQVIIAihGDcrFA7MU3U1zAbmYgxOUffFBk5qaiPWSh5HT-3LRofQFbLRLCdzlPIE_viLcTU0cp58aP7plwVnJI7-ADw2UEDRF8pf-1CaBe045bf05g"
              alt="Model wearing MONO oversized charcoal wool overcoat and cream trousers in a sunlit minimalist concrete gallery"
              className="w-full h-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.02]"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-surface border border-outline px-4 py-3 rounded-xs">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-on-surface-muted">
                  Featured Silhouette
                </p>
                <p className="font-display text-base font-medium text-on-surface">
                  Atelier Wool Overcoat — Charcoal
                </p>
              </div>
              <span className="text-sm font-medium text-on-surface tabular-nums">
                $320.00
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
