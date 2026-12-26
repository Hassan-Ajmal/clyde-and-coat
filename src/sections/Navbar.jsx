import { useState } from 'react'
import { business, navLinks, quoteCta } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-display text-2xl font-semibold tracking-tight text-ink"
        >
          {business.name}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={business.phoneHref}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
          >
            <Icon name="Phone" className="h-4 w-4 text-accent" />
            {business.phone}
          </a>
          <a
            href={quoteCta.href}
            className="inline-flex min-h-11 items-center justify-center rounded-btn bg-accent px-4 text-sm font-semibold text-paper transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {quoteCta.label}
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-btn text-ink transition-colors hover:bg-accent-soft lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'X' : 'Menu'} className="h-6 w-6" />
        </button>
      </Container>

      {open && (
        <nav id="mobile-menu" className="border-t border-line bg-paper lg:hidden" aria-label="Mobile">
          <Container className="py-3">
            <ul className="divide-y divide-line">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center py-3 text-base font-medium text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-col gap-3 pb-2">
              <a
                href={business.phoneHref}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-2 py-3 text-sm font-semibold text-ink"
              >
                <Icon name="Phone" className="h-4 w-4 text-accent" />
                {business.phone}
              </a>
              <a
                href={quoteCta.href}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-btn bg-accent px-4 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent-dark"
              >
                {quoteCta.label}
              </a>
            </div>
          </Container>
        </nav>
      )}
    </header>
  )
}
