import { business, navLinks } from '../content.js'
import Container from '../components/ui/Container.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight">
              {business.shortName}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{business.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-sm text-muted transition-colors hover:text-ink">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
          <div className="text-sm text-muted">
            <p>{business.address}</p>
            <p className="mt-1">
              <a href={business.phoneHref} className="hover:text-ink">
                {business.phone}
              </a>
            </p>
            <p className="mt-1">
              <a href={`mailto:${business.email}`} className="hover:text-ink">
                {business.email}
              </a>
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}
