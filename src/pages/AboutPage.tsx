import { Container } from "../components/ui/Container";

const techStack = [
  "React 19",
  "TypeScript",
  "Vite",
  "Tailwind CSS v4",
  "Redux Toolkit",
  "RTK Query",
  "React Router",
  "React Hook Form",
  "Zod",
  "Sonner",
  "Lucide Icons",
];

export function AboutPage() {
  return (
    <Container as="section" className="py-12 md:py-20 space-y-12">
      <div className="max-w-2xl space-y-4 border-b border-outline pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text">
          About MONO
        </p>
        <h1 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-on-background">
          Everyday pieces. Distinctive living.
        </h1>
        <p className="text-base leading-relaxed text-on-surface-muted">
          MONO is a minimalist fashion and lifestyle storefront concept built
          around architectural silhouettes, warm off-white surfaces, crisp
          hairlines, and restrained lime accents.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-surface border border-outline rounded-xs p-6 md:p-8 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text">
            The Developer
          </p>
          <h2 className="font-display text-2xl font-medium text-on-surface">
            Omar Helmy
          </h2>
          <p className="text-sm leading-relaxed text-on-surface-muted">
            I&apos;m Omar Helmy, a full stack engineer focused on building
            clean, responsive, and maintainable web applications. MONO Store was
            crafted as a full-featured frontend portfolio project to demonstrate
            modern React architecture, state management, API caching, form
            validation, and mobile-first UI engineering.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://github.com/OHelmyy"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center h-9 px-4 bg-primary text-on-primary text-xs font-medium rounded-xs hover:bg-primary-hover transition-colors duration-150"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/omar-helmy-b51b9b2b6/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center h-9 px-4 bg-surface border border-outline-strong text-on-surface text-xs font-medium rounded-xs hover:bg-surface-container transition-colors duration-150"
            >
              LinkedIn
            </a>
          </div>
          <p className="text-xs text-secondary-text pt-2 border-t border-outline">
            Note: This is a frontend portfolio demo powered by DummyJSON and
            browser LocalStorage—no real payments or orders are processed.
          </p>
        </div>

        <div className="lg:col-span-5 bg-surface border border-outline rounded-xs p-6 md:p-8 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-secondary-text">
            Built With
          </p>
          <h2 className="font-display text-xl font-medium text-on-surface">
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-surface-container-low border border-outline text-xs font-medium text-on-surface rounded-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
