import Container from './Container.jsx'

/*
  One section rhythm for the whole site: py-20 / sm:py-24,
  eyebrow + display heading + optional sub, left-aligned.
  tone="surface" gives a white band; default is paper.
*/
export default function Section({ id, eyebrow, heading, sub, tone, children }) {
  return (
    <section
      id={id}
      className={`${tone === 'surface' ? 'bg-surface' : ''} scroll-mt-24 py-20 md:py-28 lg:py-32`}
    >
      <Container>
        {(eyebrow || heading) && (
          <div className="mb-12 max-w-3xl">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {heading && (
              <h2 className="heading-section font-semibold text-balance text-ink">{heading}</h2>
            )}
            {sub && <p className="mt-5 max-w-2xl leading-relaxed text-muted">{sub}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}
