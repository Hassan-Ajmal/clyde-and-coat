import { useState } from 'react'
import { bentoServices, services } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'
import commercialPainting from '../assets/images/commercial-painting.jpg'
import floorSanding from '../assets/images/floor-sanding.jpg'
import plasteringSkimming from '../assets/images/plastering-skimming.jpg'

const cardImages = {
  '03': {
    src: commercialPainting,
    alt: 'Painter brushing deep red paint onto a traditional Glasgow shopfront',
  },
  '04': {
    src: floorSanding,
    alt: 'Floor sander working across a stripped pine floor in a bright tenement room',
  },
  '05': {
    src: plasteringSkimming,
    alt: 'Plasterer skimming a wall with a trowel beside a bay window in a tenement flat',
  },
}

export default function BentoServices() {
  const [showAll, setShowAll] = useState(false)

  return (
    <section
      id={bentoServices.id}
      className="scroll-mt-24 bg-[#790B13] py-20 text-[#FFF0DC] md:py-28 lg:py-32"
    >
      <Container>
        {/* Header */}
        <div className="mb-12 max-w-3xl md:mb-14">
          <p className="eyebrow eyebrow-light mb-5">{bentoServices.eyebrow}</p>
          <h2 className="heading-section font-semibold text-balance text-[#FFF0DC]">
            {bentoServices.heading}{' '}
            <span className="font-display font-medium text-[#FFF0DC] italic">
              {bentoServices.headingItalic}
            </span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[#FFF0DC]/78">
            {bentoServices.sub}
          </p>
        </div>

        {/* Balanced 3x2 bento grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {bentoServices.cards.map((card) => {
            const fallbackImage = cardImages[card.index]
            const imageSrc = card.image ?? fallbackImage?.src
            const imageAlt = card.imageAlt ?? fallbackImage?.alt

            return (
              <article
                key={card.title}
                tabIndex={0}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#FFF0DC]/18 bg-[#5B080E]/55 outline-none focus-visible:ring-2 focus-visible:ring-[#FFF0DC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#790B13]"
              >
                {/* Full-bleed photo or clean architectural placeholder surface */}
                {imageSrc ? (
                  <>
                    <img
                      src={imageSrc}
                      alt={imageAlt}
                      width="900"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                    />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#790B13]/85 via-[#790B13]/25 to-[#790B13]/15"
                  />
                </>
              ) : (
                <div className="relative flex h-full w-full flex-col justify-between p-6">
                  {/* Subtle architectural grid lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,240,220,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,240,220,0.22) 1px, transparent 1px)',
                      backgroundSize: '44px 44px',
                    }}
                  />
                  <div className="relative z-10 flex items-center gap-2.5 text-[#FFF0DC]/70">
                    <Icon name={card.icon} className="h-5 w-5" />
                    <span className="text-[11px] font-semibold tracking-[0.16em] uppercase">
                      {card.placeholderNote}
                    </span>
                  </div>
                </div>
              )}

              {/* Top-left index badge */}
              <span className="pointer-events-none absolute top-5 left-5 z-10 inline-flex h-8 items-center rounded-full border border-[#FFF0DC]/28 bg-[#790B13]/65 px-3 text-[11px] font-semibold tracking-[0.14em] text-[#FFF0DC] tabular-nums">
                {card.index}
              </span>

              {/* Top-right floating corner arrow button */}
              <a
                href={card.href}
                aria-label={`${card.title} — ${bentoServices.readMoreLabel}`}
                className="corner-arrow absolute top-4 right-4 z-20"
              >
                <Icon name="ArrowUpRight" className="h-4 w-4" />
              </a>

              {/* Resting bottom title */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-6 transition-opacity duration-300 group-focus-within:opacity-0 group-hover:opacity-0">
                <h3 className="font-display text-[1.75rem] leading-[1.08] font-semibold text-[#FFF0DC] sm:text-[2rem]">
                  {card.title}
                </h3>
              </div>

              {/* Hover / focus-within drawer */}
              <div className="bento-drawer absolute inset-x-0 bottom-0 z-20 flex flex-col gap-3.5 rounded-t-[24px] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[1.5rem] leading-tight font-semibold text-[#790B13]">
                    {card.title}
                  </h3>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#790B13]/55 tabular-nums">
                    {card.index}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#790B13]/80">{card.text}</p>
                <a
                  href={card.href}
                  className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#790B13] px-4 py-2 text-xs font-semibold tracking-[0.04em] text-[#FFF0DC] uppercase transition-colors hover:bg-[#5B080E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
                >
                  {bentoServices.readMoreLabel}
                  <Icon name="ArrowRight" className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
            )
          })}

          {/* 6th card: Stylised Glasgow Areas Map panel */}
          <article className="group relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-[28px] bg-[#FFF0DC] p-6 text-[#790B13]">
            {/* Minimalist River Clyde + map grid SVG */}
            <svg
              viewBox="0 0 360 220"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Soft street grid lines */}
              <path
                d="M0 55 H360 M0 110 H360 M0 165 H360 M72 0 V220 M144 0 V220 M216 0 V220 M288 0 V220"
                stroke="#790B13"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
              {/* Stylised River Clyde curve */}
              <path
                d="M-10 132 C72 138 112 96 184 114 C252 132 292 108 370 118"
                stroke="#790B13"
                strokeOpacity="0.22"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </svg>

            {/* Pin markers */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {bentoServices.mapCard.pins.map((pin) => (
                <div
                  key={pin.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                >
                  <span className="flex items-center gap-1.5 rounded-full border border-[#790B13]/22 bg-[#FFF0DC]/95 px-2 py-0.5 shadow-xs">
                    <span
                      className={`shrink-0 rounded-full bg-[#790B13] ${
                        pin.primary ? 'h-2.5 w-2.5' : 'h-1.5 w-1.5'
                      }`}
                    />
                    <span
                      className={`text-[10px] leading-none font-semibold tracking-[0.04em] whitespace-nowrap text-[#790B13] ${
                        pin.primary ? 'uppercase' : ''
                      }`}
                    >
                      {pin.label}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            {/* Top bar */}
            <div className="relative z-10 flex items-start justify-between">
              <span className="inline-flex h-8 items-center rounded-full border border-[#790B13]/18 bg-[#FFF0DC]/95 px-3 text-[11px] font-semibold tracking-[0.14em] text-[#790B13] uppercase">
                {bentoServices.mapCard.eyebrow}
              </span>
              <a
                href={bentoServices.mapCard.ctaHref}
                aria-label={bentoServices.mapCard.ctaLabel}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#790B13] text-[#FFF0DC] transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:rotate-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
              >
                <Icon name="ArrowUpRight" className="h-4 w-4" />
              </a>
            </div>

            {/* Bottom label */}
            <div className="relative z-10 mt-auto rounded-2xl bg-[#FFF0DC]/92 p-3 backdrop-blur-xs">
              <h3 className="font-display text-[1.5rem] leading-tight font-semibold text-[#790B13]">
                {bentoServices.mapCard.title}
              </h3>
              <a
                href={bentoServices.mapCard.ctaHref}
                className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-[#790B13]/80 uppercase transition-colors hover:text-[#5B080E]"
              >
                {bentoServices.mapCard.ctaLabel}
                <Icon name="ArrowRight" className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        </div>

        {/* Centred outlined "All services" toggle pill */}
        <div className="mt-12 flex justify-center md:mt-14">
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="all-services-list"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#FFF0DC]/40 px-7 py-3 text-sm font-semibold tracking-[0.02em] text-[#FFF0DC] transition-colors hover:bg-[#FFF0DC] hover:text-[#790B13] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0DC]"
          >
            <span>
              {showAll ? bentoServices.hideServicesLabel : bentoServices.allServicesLabel}
            </span>
            <Icon
              name="ChevronDown"
              className={`h-4 w-4 transition-transform duration-300 ${
                showAll ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Expandable full 9-service list */}
        {showAll && (
          <div
            id="all-services-list"
            className="mt-10 border-t border-[#FFF0DC]/22 pt-10"
          >
            <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.items.map((item, idx) => (
                <li
                  key={item.title}
                  className="flex gap-4 border-b border-[#FFF0DC]/16 pb-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FFF0DC]/28 text-[#FFF0DC]">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-[#FFF0DC]/55 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#FFF0DC]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#FFF0DC]/76">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  )
}
