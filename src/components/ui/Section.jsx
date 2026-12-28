import Container from './Container.jsx'
import Reveal from '../Reveal.jsx'

/* Consistent section rhythm with observer driven heading reveals. */
export default function Section({ id, eyebrow, heading, sub, tone, children, className = '' }) {
  return (
    <section id={id} className={`${tone === 'surface' ? 'bg-surface' : ''} scroll-mt-24 py-20 md:py-28 lg:py-32 ${className}`}>
      <Container>
        {(eyebrow || heading) && (
          <Reveal className="mb-12 max-w-3xl">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {heading && <h2 className="heading-section font-semibold text-balance text-ink">{heading}</h2>}
            {sub && <p className="mt-5 max-w-2xl leading-relaxed text-muted">{sub}</p>}
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  )
}
