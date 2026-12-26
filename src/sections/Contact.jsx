import { useState } from 'react'
import { business, contact } from '../content.js'
import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'

const inputClasses =
  'w-full rounded-btn border border-line bg-surface px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-accent'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    if (!contact.formAction) {
      // No backend wired yet — show confirmation locally.
      e.preventDefault()
      setSent(true)
    }
  }

  return (
    <Section id={contact.id} eyebrow={contact.eyebrow} heading={contact.heading} sub={contact.sub} tone="surface">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="space-y-8 lg:col-span-2">
          <div>
            <h3 className="mb-3 flex items-center gap-2 font-semibold">
              <Icon name="Phone" className="h-4 w-4 text-accent" /> Call us
            </h3>
            <a href={business.phoneHref} className="text-muted hover:text-ink">
              {business.phone}
            </a>
          </div>
          <div>
            <h3 className="mb-3 flex items-center gap-2 font-semibold">
              <Icon name="Mail" className="h-4 w-4 text-accent" /> Email
            </h3>
            <a href={`mailto:${business.email}`} className="text-muted hover:text-ink">
              {business.email}
            </a>
          </div>
          <div>
            <h3 className="mb-3 flex items-center gap-2 font-semibold">
              <Icon name="MapPin" className="h-4 w-4 text-accent" /> Visit
            </h3>
            <p className="text-muted">{business.address}</p>
            <p className="mt-1 text-sm text-muted">{business.serviceArea}</p>
          </div>
          <div>
            <h3 className="mb-3 flex items-center gap-2 font-semibold">
              <Icon name="Clock" className="h-4 w-4 text-accent" /> Opening hours
            </h3>
            <ul className="space-y-1.5 text-muted">
              {business.hours.map((row) => (
                <li key={row.days} className="flex justify-between gap-6">
                  <span>{row.days}</span>
                  <span className="font-medium text-ink">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3">
          {sent ? (
            <div className="flex h-full flex-col items-start justify-center rounded-card border border-line bg-accent-soft/60 p-8">
              <Icon name="Check" className="h-8 w-8 text-accent" />
              <h3 className="mt-4 font-display text-2xl font-semibold">Thanks — request received.</h3>
              <p className="mt-2 text-muted">
                We usually reply within one business day. Need us sooner? Call {business.phone}.
              </p>
            </div>
          ) : (
            <form
              action={contact.formAction || undefined}
              method={contact.formAction ? 'POST' : undefined}
              onSubmit={handleSubmit}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                  Name
                </label>
                <input id="name" name="name" required placeholder="Your name" className={inputClasses} />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
                  Phone
                </label>
                <input id="phone" name="phone" type="tel" required placeholder="Best number to reach you" className={inputClasses} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input id="email" name="email" type="email" placeholder="you@example.com" className={inputClasses} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
                  What do you need?
                </label>
                <select id="service" name="service" className={inputClasses} defaultValue={contact.services[0]}>
                  {contact.services.map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Tell us about the job
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="What needs doing, where, and any timing that matters…"
                  className={inputClasses}
                />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" className="w-full sm:w-auto">
                  Send request
                  <Icon name="ArrowRight" className="h-4 w-4" />
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  )
}
