import { business, hero } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'
import ImagePlaceholder from '../components/ImagePlaceholder.jsx'

const [headingStart, headingEnd] = hero.heading.split(hero.headingItalic)

const grainTexture =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")"

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-20 overflow-hidden bg-paper pb-20 sm:pb-24">
      <div className="relative overflow-hidden bg-teal text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-soft-light"
          style={{ backgroundImage: grainTexture }}
        />

        <Container className="relative z-10 pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-52">
          <div className="max-w-4xl">
            <p className="mb-5 text-sm font-semibold tracking-wide text-accent uppercase">{hero.eyebrow}</p>
            <h1 className="font-display text-5xl leading-[1.02] font-semibold text-balance text-paper sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              {headingStart}
              <span className="font-medium italic">{hero.headingItalic}</span>
              {headingEnd}
            </h1>
            <span aria-hidden="true" className="mt-7 block h-px w-28 bg-accent" />

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">{hero.sub}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={hero.primaryCta.href}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-btn bg-accent px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {hero.primaryCta.label}
                <Icon name="ArrowRight" className="h-4 w-4" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-btn border border-paper/30 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
              >
                <Icon name="Phone" className="h-4 w-4 text-accent" />
                {hero.secondaryCta.label} {business.phone}
              </a>
            </div>

            <ul className="mt-10 flex flex-col gap-2.5 text-sm font-medium text-paper/80 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2">
              {hero.points.map((point, index) => (
                <li key={point} className="flex items-center gap-3">
                  {index > 0 && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />}
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>

      <Container className="relative z-10 mt-10 sm:mt-12 lg:-mt-36">
        <div className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-lg">
          {hero.image ? (
            <img
              src={hero.image}
              alt={hero.imageAlt}
              className="aspect-[4/5] w-full rounded-t-full border border-line object-cover"
            />
          ) : (
            <ImagePlaceholder
              label={hero.imagePlaceholder.label}
              aspectClass="aspect-[4/5]"
              shapeClass="rounded-t-full"
            />
          )}
        </div>
      </Container>
    </section>
  )
}
