import { business, hero } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import ImagePlaceholder from '../components/ImagePlaceholder.jsx'

const [headingStart, headingEnd] = hero.heading.split(hero.headingItalic)

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold tracking-wide text-accent uppercase">{hero.eyebrow}</p>
          <h1 className="font-display text-4xl leading-[1.05] font-semibold text-balance text-ink sm:text-5xl lg:text-6xl">
            {headingStart}
            <span className="font-medium italic">{hero.headingItalic}</span>
            {headingEnd}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{hero.sub}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-btn bg-accent px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {hero.primaryCta.label}
              <Icon name="ArrowRight" className="h-4 w-4" />
            </a>
            <Button href={hero.secondaryCta.href} variant="secondary" className="min-h-11">
              <Icon name="Phone" className="h-4 w-4 text-accent" />
              {hero.secondaryCta.label} {business.phone}
            </Button>
          </div>

          <ul className="mt-10 flex flex-col gap-2 text-sm font-medium text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2">
            {hero.points.map((point, index) => (
              <li
                key={point}
                className={
                  index > 0
                    ? 'border-t border-line pt-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4'
                    : undefined
                }
              >
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 sm:mt-16">
          {hero.image ? (
            <img
              src={hero.image}
              alt={hero.imageAlt}
              className="aspect-[4/5] w-full rounded-card border border-line object-cover lg:aspect-video"
            />
          ) : (
            <ImagePlaceholder
              label={hero.imagePlaceholder.label}
              aspectClass="aspect-[4/5] lg:aspect-video"
            />
          )}
        </div>
      </Container>
    </section>
  )
}
