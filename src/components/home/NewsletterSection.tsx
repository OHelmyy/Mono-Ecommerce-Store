import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Container } from '../ui/Container'

export function NewsletterSection() {
  const [email, setEmail] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!email.trim()) return
    toast.success('Subscribed to Studio Dispatch. Welcome to MONO.')
    setEmail('')
  }

  return (
    <section className="bg-primary text-on-primary border-t border-outline-strong">
      <Container className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.8px] text-accent">
            Studio Dispatch
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-medium tracking-tight text-on-primary text-balance">
            Private previews and seasonal notes.
          </h2>
          <p className="text-sm text-on-primary/75 max-w-prose">
            Receive early access to small-batch drops and 10% off your first
            order.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 flex flex-col sm:flex-row items-stretch gap-2"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
            placeholder="Enter your email address"
            className="flex-1 px-4 py-3.5 bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline rounded-xs text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus:border-accent"
          />
          <button
            type="submit"
            className="px-6 py-3.5 bg-accent text-on-accent rounded-xs text-sm font-medium hover:bg-accent-hover transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      </Container>
    </section>
  )
}
