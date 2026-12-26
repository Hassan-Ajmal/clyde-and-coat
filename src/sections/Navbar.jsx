import { useState } from 'react'
import { business, navLinks } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-xl font-semibold tracking-tight">
          {business.shortName}
          <span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-muted transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href={business.phoneHref} className="flex items-center gap-2 text-sm font-semibold">
            <Icon name="Phone" className="h-4 w-4 text-accent" />
            {business.phone}
          </a>
          <Button href="#contact" className="px-4 py-2.5">
            Get a quote
          </Button>
        </div>

        <button
          className="rounded-btn p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <Icon name={open ? 'X' : 'Menu'} className="h-6 w-6" />
        </button>
      </Container>

      {open && (
        <nav className="border-t border-line bg-paper px-5 py-4 md:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-btn px-3 py-2.5 font-medium hover:bg-accent-soft"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <Button href="#contact" className="w-full" onClick={() => setOpen(false)}>
                Get a free quote
              </Button>
            </li>
            <li>
              <a href={business.phoneHref} className="flex items-center justify-center gap-2 px-3 py-3 text-sm font-semibold">
                <Icon name="Phone" className="h-4 w-4 text-accent" />
                {business.phone}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
