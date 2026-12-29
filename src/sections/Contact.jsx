import { useState } from 'react'
import { business, contact } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'
import Reveal from '../components/Reveal.jsx'

const inputBase =
  'h-12 w-full rounded-xl bg-[#FAF7F2] pl-11 pr-4 text-sm text-[#1B221F] placeholder:text-[#1B221F]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  area: '',
  service: contact.services[0],
  message: '',
  website: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  function updateField(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError(null)
  }

  function buildSummary() {
    return [
      `Quote request — ${business.name}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim() || 'Not provided'}`,
      `Postcode / Area: ${form.area.trim() || 'Not provided'}`,
      `Work needed: ${form.service}`,
      `Details: ${form.message.trim() || 'Not provided'}`,
    ].join('\n')
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (form.website.trim()) return

    const name = form.name.trim()
    const phone = form.phone.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    const phoneDigits = phone.replace(/\D/g, '')
    const phonePattern = /^\+?[\d\s().-]+$/
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    const invalidField = (field, message) => {
      setError({ field, message })
      document.getElementById(`quote-${field}`)?.focus()
    }

    if (name.length < 2 || name.length > 80) {
      invalidField('name', contact.validation.name)
      return
    }
    if (!phonePattern.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
      invalidField('phone', contact.validation.phone)
      return
    }
    if (email && (email.length > 254 || !emailPattern.test(email))) {
      invalidField('email', contact.validation.email)
      return
    }
    if (message.length < 10 || message.length > 1000) {
      invalidField('message', contact.validation.message)
      return
    }

    const subject = encodeURIComponent(`Quote request — ${form.service} (${form.name.trim()})`)
    const body = encodeURIComponent(buildSummary())
    const mailtoHref = `mailto:${business.email}?subject=${subject}&body=${body}`

    setError(null)
    setSubmitted(true)
    setCopied(false)
    window.location.href = mailtoHref
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(buildSummary())
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id={contact.id}
      className="scroll-mt-24 bg-[#1E2723] py-20 text-[#F3EFE8] md:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column */}
          <Reveal as="div" className="lg:col-span-5">
            <h2 className="font-sans text-[clamp(2.5rem,5vw,4rem)] leading-[0.98] font-bold tracking-[-0.03em] text-balance text-[#F3EFE8]">
              {contact.heading}
            </h2>

            {/* Tapered warm ivory SVG brush-stroke underline */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 18"
              fill="none"
              className="mt-5 h-4 w-56 sm:w-64"
            >
              <path
                d="M2 10.5C58 4.2 152 2.4 257 6.8C258.5 6.9 258.4 9.3 256.8 9.6C188 12.8 96 14.2 4 15.2C1.2 15.2 0.2 10.7 2 10.5Z"
                fill="#F3EFE8"
              />
            </svg>

            <p className="mt-6 max-w-md text-base leading-[1.65] text-[#F3EFE8]/78">
              {contact.sub}
            </p>

            <div className="mt-10 border-t border-[#F3EFE8]/22 pt-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#F3EFE8]/78 uppercase">
                {contact.talkLabel}
              </p>
              <a
                href={business.phoneHref}
                className="group mt-4 inline-flex min-h-12 items-center gap-4 text-[#F3EFE8] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EFE8]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F3EFE8]/35  group-hover:bg-[#F3EFE8] group-hover:text-[#1B221F]">
                  <Icon name="Phone" className="h-5 w-5" />
                </span>
                <span className="font-sans text-xl font-semibold tracking-[-0.01em] tabular-nums sm:text-2xl">
                  {business.phone}
                </span>
              </a>
              <p className="mt-2 text-xs text-[#F3EFE8]/60">
                Dummy contact details for test site ({business.email})
              </p>
            </div>
          </Reveal>

          {/* Right column: solid warm ivory inputs */}
          <Reveal as="div" delay={100} className="lg:col-span-7">
            {submitted ? (
              <div role="status" className="rounded-[24px] border border-[#F3EFE8]/22 bg-[#F3EFE8]/10 p-8 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3EFE8] text-[#1B221F]">
                  <Icon name="Check" className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-3xl font-semibold text-[#F3EFE8]">
                  Draft email opened
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F3EFE8]/78">
                  Your mail app should open a pre-filled quote request to{' '}
                  <span className="font-medium text-[#F3EFE8]">{business.email}</span> (dummy).
                  If it did not open, copy the summary below.
                </p>

                <pre className="mt-5 overflow-x-auto rounded-xl bg-[#1E2723]/65 p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#F3EFE8]/90">
                  {buildSummary()}
                </pre>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F3EFE8] px-5 py-2.5 text-sm font-semibold text-[#1E2723]  hover:bg-[#F3EFE8]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
                  >
                    <Icon name={copied ? 'Check' : 'Copy'} className="h-4 w-4" />
                    {copied ? 'Summary copied' : 'Copy quote summary'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#F3EFE8]/35 px-5 py-2.5 text-sm font-semibold text-[#F3EFE8]  hover:border-[#F3EFE8]/70"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={updateField}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px overflow-hidden"
                />
                <div>
                  <label htmlFor="quote-name" className="sr-only">
                    Full Name
                  </label>
                  <div className="relative">
                    <Icon
                      name="User"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1B221F]/65"
                    />
                    <input
                      id="quote-name"
                      autoComplete="name"
                      aria-invalid={error?.field === 'name'}
                      aria-describedby={error?.field === 'name' ? 'quote-form-error' : undefined}
                      name="name"
                      type="text"
                      required
                      maxLength={80}
                      value={form.name}
                      onChange={updateField}
                      placeholder="Full Name *"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-phone" className="sr-only">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Icon
                      name="Phone"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1B221F]/65"
                    />
                    <input
                      id="quote-phone"
                      autoComplete="tel"
                      aria-invalid={error?.field === 'phone'}
                      aria-describedby={error?.field === 'phone' ? 'quote-form-error' : undefined}
                      name="phone"
                      type="tel"
                      required
                      maxLength={24}
                      value={form.phone}
                      onChange={updateField}
                      placeholder="Phone Number *"
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-email" className="sr-only">
                    Email
                  </label>
                  <div className="relative">
                    <Icon
                      name="AtSign"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1B221F]/65"
                    />
                    <input
                      id="quote-email"
                      autoComplete="email"
                      aria-invalid={error?.field === 'email'}
                      aria-describedby={error?.field === 'email' ? 'quote-form-error' : undefined}
                      name="email"
                      type="email"
                      maxLength={254}
                      value={form.email}
                      onChange={updateField}
                      placeholder="Email Address"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-area" className="sr-only">
                    Postcode / Area
                  </label>
                  <div className="relative">
                    <Icon
                      name="MapPin"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1B221F]/65"
                    />
                    <input
                      id="quote-area"
                      autoComplete="postal-code"
                      name="area"
                      type="text"
                      maxLength={80}
                      value={form.area}
                      onChange={updateField}
                      placeholder="Postcode / Area (e.g. G12)"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="quote-service" className="sr-only">
                    Work needed
                  </label>
                  <div className="relative">
                    <Icon
                      name="Briefcase"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1B221F]/65"
                    />
                    <select
                      id="quote-service"
                      name="service"
                      value={form.service}
                      onChange={updateField}
                      className={`${inputBase} appearance-none pr-10`}
                    >
                      {contact.services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <Icon
                      name="ChevronDown"
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#1B221F]/65"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="quote-message" className="sr-only">
                    Message
                  </label>
                  <div className="relative">
                    <Icon
                      name="MessageSquare"
                      className="pointer-events-none absolute top-4 left-3.5 h-4 w-4 text-[#1B221F]/65"
                    />
                    <textarea
                      id="quote-message"
                      aria-invalid={error?.field === 'message'}
                      aria-describedby={error?.field === 'message' ? 'quote-form-error' : undefined}
                      name="message"
                      rows="4"
                      required
                      maxLength={1000}
                      value={form.message}
                      onChange={updateField}
                      placeholder="Tell us what needs doing, rooms or surfaces, and any timing that matters…"
                      className="w-full rounded-xl bg-[#FAF7F2] pt-3.5 pr-4 pb-3.5 pl-11 text-sm text-[#1B221F] placeholder:text-[#1B221F]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
                    />
                  </div>
                </div>

                {error && (
                  <p id="quote-form-error" role="alert" className="text-sm font-medium text-[#F3EFE8] sm:col-span-2">
                    {error.message}
                  </p>
                )}

                <div className="pt-2 sm:col-span-2">
                  <button
                    type="submit"
                    className="group inline-flex min-h-14 w-full items-center justify-center gap-3.5 rounded-full bg-[#F3EFE8] py-2 pr-7 pl-2 text-sm font-semibold tracking-[0.01em] text-[#1E2723]  hover:bg-[#F3EFE8]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8] sm:w-auto"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EFE8] text-[#1E2723] transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:rotate-45">
                      <Icon name="ArrowUpRight" className="h-4 w-4" />
                    </span>
                    Send quote request
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

