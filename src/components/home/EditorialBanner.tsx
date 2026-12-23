import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Container } from '../ui/Container'

export function EditorialBanner() {
  return (
    <Container as="section" id="about" className="py-12 md:py-16">
      <div className="bg-surface border border-outline rounded-xs grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        <div className="lg:col-span-7 bg-surface-container">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrCSU4PqLL0BG_w2FYB50OBIXCGUISL5LmsRuVgFMrqQKmwW7OPXtzNyUTNu0HyfBgcKma3rKrFYS8iKF5WLxfGOJeJESfq-HDwVx4L8whokdHqkHrldio3E1oObkvf3UIQoRxJdkeGTXSlnxnvS3vQjVqvaA0J_yRLw_V4hmnGPaElonxRMcV-vhDQvCUHY8sFs55Sm6KQZsxgbS5_ZcTUKMYlrAP2PIFnbH1Uo5dv3dnnK-YdlKIoaSA"
            alt="Minimalist stoneware ceramics, natural linen, and structured leather bag on travertine plinth"
            className="w-full h-full min-h-[280px] lg:min-h-[400px] object-cover"
          />
        </div>

        <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="inline-flex self-start px-2.5 py-1 bg-accent text-on-accent rounded-xs text-[11px] font-semibold uppercase tracking-[0.8px]">
              Editorial Capsule
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-on-surface text-balance">
              The Tactile Living Edit
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-muted text-pretty">
              Objects shaped from raw stoneware, brushed aluminum, and
              vegetable-tanned leather. Crafted to bring quiet permanence to
              your table and studio.
            </p>
          </div>

          <div className="pt-6 border-t border-outline flex items-center justify-between gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-xs hover:bg-primary-hover transition-colors duration-150 text-sm font-medium"
            >
              <span>Discover Objects</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
            <span className="text-[11px] font-semibold uppercase tracking-[0.8px] text-on-surface-muted">
              Edition 02
            </span>
          </div>
        </div>
      </div>
    </Container>
  )
}
