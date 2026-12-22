import { Link } from 'react-router'
import { Container } from '../components/ui/Container'

interface PlaceholderPageProps {
  title: string
  description: string
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <Container as="section" className="py-16 md:py-24">
      <div className="max-w-lg space-y-4">
        <span className="inline-block bg-accent text-on-accent text-[11px] font-semibold uppercase tracking-[0.8px] px-2.5 py-1">
          Coming Soon
        </span>
        <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-primary">
          {title}
        </h1>
        <p className="text-sm text-secondary-text leading-relaxed">
          {description}
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-primary text-on-primary hover:bg-primary-hover h-10 px-5 text-sm font-medium rounded-xs transition-colors duration-150"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </Container>
  )
}
