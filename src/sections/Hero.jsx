import { hero } from '../content.js'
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
      className="relative scroll-mt-24 overflow-x-clip border-b border-line bg-paper"
    >
      {/* Subtle organic plaster texture over warm canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-multiply"
        style={{ backgroundImage: grainTexture }}
      />

      <Container className="relative z-10 py-20 md:py-28 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left hero: warm ivory cream canvas, deep burgundy headline */}
          <div className="animate-gentle-rise lg:col-span-7">
            <p className="eyebrow mb-6">{hero.eyebrow}</p>

            <h1 className="heading-hero font-bold text-balance text-[#790B13]">
              {headingStart}
              <span className="heading-accent">{hero.headingItalic}</span>
              {headingEnd}
            </h1>

            <span aria-hidden="true" className="mt-8 block h-px w-20 bg-line" />

            <p className="mt-7 max-w-xl text-base leading-[1.65] text-muted sm:text-[1.0625rem]">
              {hero.sub}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <a
                href={hero.primaryCta.href}
                className="group inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#790B13] py-1.5 pr-6 pl-1.5 text-sm font-semibold tracking-[0.01em] text-[#FFF0DC] transition-colors hover:bg-[#790B13] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0DC] text-[#790B13] transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:rotate-45">
                  <Icon name="ArrowUpRight" className="h-4 w-4" />
                </span>
                <span>{hero.primaryCta.label}</span>
              </a>

              <a
                href={hero.exploreCta.href}
                className="group inline-flex min-h-12 w-fit items-center gap-3 text-sm font-semibold tracking-[0.01em] text-[#790B13] transition-colors hover:text-[#790B13] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#790B13]"
              >
                <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-line bg-surface">
                  {hero.image && (
                    <img
                      src={hero.image}
                      alt=""
                      width="44"
                      height="44"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-110"
                    />
                  )}
                </span>
                <span className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 transition-colors group-hover:border-[#790B13]">
                  {hero.exploreCta.label}
                  <Icon
                    name="ArrowUpRight"
                    className="h-4 w-4 text-[#790B13] transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6 text-[13px] font-medium tracking-[0.01em] text-muted">
              {hero.points.map((point, index) => (
                <li key={point} className="flex items-center gap-4">
                  {index > 0 && (
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  )}
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Right hero: full-bleed rounded-[28px] photo framed on soft ivory blush */}
          <div className="animate-gentle-rise-delay lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:max-w-none">
              {/* Offset burgundy hairline frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[28px] border border-accent/35 sm:translate-x-3.5 sm:translate-y-3.5"
              />

              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-surface">
                {hero.image ? (
                  <img
                    src={hero.image}
                    alt={hero.imageAlt}
                    width="900"
                    height="1200"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <ImagePlaceholder
                    label={hero.imagePlaceholder.label}
                    aspectClass="aspect-[4/5]"
                    shapeClass="rounded-[28px]"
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

