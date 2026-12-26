import Container from './Container.jsx'

/*
  One section rhythm for the whole site: py-20 / sm:py-24,
  eyebrow + display heading + optional sub, left-aligned.
  tone="surface" gives a white band; default is paper.
*/
export default function Section({ id, eyebrow, heading, sub, tone, children }) {
  return (
    <section id={id} className={`${tone === 'surface' ? 'bg-surface' : ''} scroll-mt-20 py-20 sm:py-24`}>
      <Container>
        {(eyebrow || heading) && (
          <div className="mb-12 max-w-2xl">
            {eyebrow && (
              <p className="mb-3 text-sm font-semibold tracking-wide text-accent uppercase">{eyebrow}</p>
            )}
            {heading && (
              <h2 className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
                {heading}
              </h2>
            )}
            {sub && <p className="mt-4 leading-relaxed text-muted">{sub}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}
