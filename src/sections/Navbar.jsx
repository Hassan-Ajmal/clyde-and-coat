import { useEffect, useRef, useState } from 'react'
import { accessibilityLabels, business, navLinks, quoteCta } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const hasAmpersand = business.name.includes('&')
  const [brandStart, brandEnd] = hasAmpersand ? business.name.split('&') : [business.name, '']

  return (
    <header className="sticky top-0 z-50 border-b border-[#1B221F]/12 bg-paper/95 backdrop-blur-xs">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-btn focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {accessibilityLabels.skipToMain}
      </a>
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <a
          href="#/"
          className="inline-flex min-h-11 items-center gap-0.5 font-display text-[1.65rem] leading-none font-semibold tracking-tight text-ink transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:text-[1.8rem]"
        >
          {hasAmpersand ? (
            <>
              <span>{brandStart.trim()}</span>
              <span className="px-0.5 font-medium text-accent italic">&amp;</span>
              <span>{brandEnd.trim()}</span>
            </>
          ) : (
            business.name
          )}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative inline-flex min-h-11 items-center text-[13px] font-medium tracking-[0.02em] text-muted  after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 hover:text-ink hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={business.phoneHref}
            className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold tracking-[0.01em] text-ink  hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <Icon name="Phone" className="h-3.5 w-3.5 text-accent" />
            {business.phone}
          </a>
          <a
            href={quoteCta.href}
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-btn bg-accent px-5 text-[13px] font-semibold tracking-[0.01em] text-paper  hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {quoteCta.label}
            <Icon name="ArrowRight" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-line/80 text-ink  hover:border-accent/50 hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'X' : 'Menu'} className="h-5 w-5" />
        </button>
      </Container>

      <nav
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-paper lg:hidden"
        aria-label="Mobile"
      >
          <Container className="py-4">
            <ul className="divide-y divide-line">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center justify-between py-3 text-base font-medium text-ink  hover:text-accent"
                  >
                    {link.label}
                    <Icon name="ArrowRight" className="h-4 w-4 text-muted" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4 pb-2">
              <a
                href={business.phoneHref}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-2.5 text-sm font-semibold text-ink"
              >
                <Icon name="Phone" className="h-4 w-4 text-accent" />
                {business.phone}
              </a>
              <a
                href={quoteCta.href}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-btn bg-accent px-5 py-3 text-sm font-semibold text-paper  hover:bg-accent-dark"
              >
                {quoteCta.label}
                <Icon name="ArrowRight" className="h-4 w-4" />
              </a>
            </div>
          </Container>
      </nav>
    </header>
  )
}

