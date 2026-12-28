import Section from '../components/ui/Section.jsx'

export const A = ({ href, children, className = '' }) => <a href={href} className={`inline-flex min-h-11 items-center ${className}`}>{children}</a>

export function Breadcrumb({ children }) {
  return <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">{children}</nav>
}

export function LinkCard({ href, title, text }) {
  return <a href={href} className="group editorial-card-lift flex h-full flex-col rounded-card border border-line p-6 transition-colors hover:bg-accent-soft"><h3 className="font-display text-2xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted">{text}</p><span className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-5 font-semibold text-ink transition-colors group-hover:text-accent-dark">Explore <span aria-hidden="true">&rarr;</span></span></a>
}

export function NotFound() {
  return <Section eyebrow="Page not found" heading="We couldn't find that page." sub="Browse our services or return home."><div className="flex gap-3"><A href="#/" className="rounded-btn bg-accent px-5 font-semibold text-paper">Home</A><A href="#/services" className="rounded-btn border border-line px-5 font-semibold">Services</A></div></Section>
}
