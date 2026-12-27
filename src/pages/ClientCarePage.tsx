import { Link } from 'react-router'
import { Container } from '../components/ui/Container'

interface ClientCarePageProps {
  eyebrow: string
  title: string
  sections: { heading: string; body: string }[]
}

export function ClientCarePage({
  eyebrow,
  title,
  sections,
}: ClientCarePageProps) {
  return (
    <Container as="section" className="py-12 md:py-20 space-y-10">
      <div className="max-w-2xl space-y-2 border-b border-outline pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text">
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-on-background">
          {title}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <div
            key={section.heading}
            className="bg-surface border border-outline rounded-xs p-6 space-y-2"
          >
            <h2 className="font-display text-lg font-medium text-on-surface">
              {section.heading}
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-muted">
              {section.body}
            </p>
          </div>
        ))}
      </div>

      <div>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center h-11 px-6 bg-primary text-on-primary text-sm font-medium rounded-xs hover:bg-primary-hover transition-colors duration-150"
        >
          Back to Shop
        </Link>
      </div>
    </Container>
  )
}
