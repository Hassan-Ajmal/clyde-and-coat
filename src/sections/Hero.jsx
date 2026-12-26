import { business, hero } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'
import ImagePlaceholder from '../components/ImagePlaceholder.jsx'

const [headingStart, headingEnd] = hero.heading.split(hero.headingItalic)

const grainTexture =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")"

export default function Hero() {
  return (
    <section
      id="top"
      className="relative scroll-mt-20 overflow-x-clip border-b border-line bg-paper"
    >
      {/* Subtle organic plaster texture over warm canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-multiply"
        style={{ backgroundImage: grainTexture }}
      />

      {/* Warm sand architectural backing panel on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[34%] border-l border-line bg-surface lg:block"
      />

      <Container className="relative z-10 py-14 sm:py-18 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left hero: warm off-white canvas, deep teal headline, copper accent */}
          <div className="animate-gentle-rise lg:col-span-7">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-accent uppercase">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-accent" />
              {hero.eyebrow}
            </p>

            <h1 className="font-display text-[clamp(2.65rem,5.8vw,4.6rem)] leading-[1.03] font-semibold tracking-[-0.015em] text-balance text-ink">
              {headingStart}
              <span className="font-medium text-accent italic">{hero.headingItalic}</span>
              {headingEnd}
            </h1>

            <span aria-hidden="true" className="mt-7 block h-px w-20 bg-line" />

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-muted sm:text-[1.0625rem]">
              {hero.sub}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={hero.primaryCta.href}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-btn bg-accent px-6 py-3 text-sm font-semibold tracking-[0.01em] text-paper transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {hero.primaryCta.label}
                <Icon
                  name="ArrowRight"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-btn border border-line bg-paper px-6 py-3 text-sm font-semibold tracking-[0.01em] text-ink transition-colors hover:border-ink/40 hover:bg-surface/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Icon name="Phone" className="h-4 w-4 text-accent" />
                {hero.secondaryCta.label} {business.phone}
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6 text-[13px] font-medium tracking-[0.01em] text-muted">
              {hero.points.map((point, index) => (
                <li key={point} className="flex items-center gap-4">
                  {index > 0 && (
                    <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                  )}
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Right hero: arched deep-teal door photo framed on warm sand */}
          <div className="animate-gentle-rise-delay lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:max-w-none">
              {/* Offset brushed-copper hairline arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-t-full border border-accent/55 sm:translate-x-3.5 sm:translate-y-3.5"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full border border-line bg-surface">
                {hero.image ? (
                  <img
                    src={hero.image}
                    alt={hero.imageAlt}
                    width="900"
                    height="1200"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <ImagePlaceholder
                    label={hero.imagePlaceholder.label}
                    aspectClass="aspect-[4/5]"
                    shapeClass="rounded-t-full"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
