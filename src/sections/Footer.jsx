import { useEffect, useRef, useState } from 'react'
import { areas, business, footer, navLinks, services } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'

const areasColA = areas.items.slice(0, 5)
const areasColB = areas.items.slice(5)

const ROLLER_TRANSITION = '1.6s cubic-bezier(0.22, 1, 0.36, 1)'

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const wordmarkClasses =
  'block font-sans text-[clamp(2.45rem,10.5vw,4rem)] leading-[0.82] font-extrabold tracking-[-0.04em] uppercase select-none whitespace-nowrap sm:text-[clamp(4rem,13vw,11rem)]'

export default function Footer() {
  const wordmarkRef = useRef(null)
  const [reducedMotion] = useState(getPrefersReducedMotion)
  const [painted, setPainted] = useState(reducedMotion)
  const [replayKey, setReplayKey] = useState(0)

  useEffect(() => {
    if (reducedMotion || painted || replayKey > 0) return
    const node = wordmarkRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setPainted(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPainted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [reducedMotion, painted, replayKey])

  useEffect(() => {
    if (replayKey === 0 || painted) return undefined
    const timer = setTimeout(() => setPainted(true), 40)
    return () => clearTimeout(timer)
  }, [replayKey, painted])

  function handleReplay() {
    if (reducedMotion) return
    setPainted(false)
    setReplayKey((k) => k + 1)
  }

  const rollerInteractive = painted && !reducedMotion

  return (
    <footer className="scroll-mt-24 overflow-x-clip border-t border-[#F3EFE8]/22 bg-[#1E2723] text-[#F3EFE8]">
      {/* Glasgow skyline CTA banner */}
      <div className="relative overflow-hidden border-b border-[#F3EFE8]/18 bg-[#1E2723] pt-20 pb-24 md:pt-24 md:pb-28">
        {/* Monochrome Glasgow landmark silhouette (tenement rooflines, Finnieston Crane, spire, arched horizon) */}
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full sm:h-40 md:h-48"
        >
          {/* Arched River Clyde horizon */}
          <path
            d="M0 198 Q720 156 1440 198 V220 H0 Z"
            fill="#F3EFE8"
            fillOpacity="0.06"
          />
          <path
            d="M0 196 Q720 154 1440 196"
            stroke="#F3EFE8"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />

          {/* Left Glasgow tenement roofline + chimneys */}
          <path
            d="M36 196 V136 H48 V120 H56 V136 H68 V120 H76 V136 H128 V124 H136 V136 H148 V124 H156 V136 H214 V116 H226 V100 H234 V116 H244 V100 H252 V116 H312 V146 H356 V196"
            fill="#F3EFE8"
            fillOpacity="0.07"
          />
          {/* Subtle gable roof */}
          <path
            d="M356 196 V142 L396 112 L436 142 V196"
            fill="#F3EFE8"
            fillOpacity="0.06"
          />

          {/* Finnieston Crane silhouette */}
          <g stroke="#F3EFE8" strokeOpacity="0.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Lattice tower */}
            <path d="M540 190 L550 86 H584 L594 190" fill="#F3EFE8" fillOpacity="0.05" />
            <path d="M544 156 H590 M547 124 H587 M544 156 L587 124 M590 156 L547 124 M547 124 L584 86 M587 124 L550 86" />
            {/* Cantilever jib & counterweight */}
            <path d="M476 74 H708 L688 60 H488 Z" fill="#F3EFE8" fillOpacity="0.07" />
            <path d="M567 60 V86 M506 74 L550 60 M632 74 L600 60 M662 74 L646 62 M682 74 L682 96" />
          </g>

          {/* Tall Victorian church spire (center-right) */}
          <path
            d="M848 192 V132 H858 V102 L872 34 L886 102 V132 H896 V192"
            fill="#F3EFE8"
            fillOpacity="0.07"
          />
          <path
            d="M858 102 H886 M864 128 V142 M880 128 V142"
            stroke="#F3EFE8"
            strokeOpacity="0.12"
            strokeWidth="1.5"
          />

          {/* Right tenement terrace & dome silhouette */}
          <path
            d="M990 194 V144 H1038 V126 Q1068 92 1098 126 V144 H1146 V122 H1156 V108 H1164 V122 H1228 V138 H1238 V124 H1246 V138 H1310 V118 H1322 V104 H1330 V118 H1342 V104 H1350 V118 H1408 V196"
            fill="#F3EFE8"
            fillOpacity="0.07"
          />
          <path d="M1068 95 V80" stroke="#F3EFE8" strokeOpacity="0.14" strokeWidth="1.5" />
        </svg>

        <Container className="relative z-10 flex flex-col items-center text-center">
          <h2 className="heading-section font-semibold text-balance text-[#F3EFE8]">
            Give your space{' '}
            <span className="font-display font-medium text-[#F3EFE8] italic">
              a fresh coat
            </span>
          </h2>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            <a
              href="#quote"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#F3EFE8] px-7 text-sm font-semibold tracking-[0.01em] text-[#1E2723]  hover:bg-[#F3EFE8]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
            >
              <span>Get a free quote</span>
              <Icon
                name="ArrowRight"
                className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-0.5"
              />
            </a>

            <a
              href={business.phoneHref}
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#F3EFE8]/30 px-6 text-sm font-semibold tracking-[0.01em] text-[#F3EFE8] tabular-nums  hover:border-[#F3EFE8]/65 hover:bg-[#F3EFE8]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
            >
              <Icon name="Phone" className="h-4 w-4" />
              {business.phone}
            </a>
          </div>
        </Container>
      </div>

      <Container className="pt-16 md:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Column 1: Dummy contact details + circular icon buttons */}
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-[#F3EFE8]">
              Clyde <span className="font-medium italic">&amp;</span> Coat
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#F3EFE8]/78">
              {footer.location}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-[#F3EFE8]/78">
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="inline-flex min-h-11 items-center hover:text-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
                >
                  {business.email}{' '}
                  <span className="text-xs text-[#F3EFE8]/55">(dummy)</span>
                </a>
              </li>
              <li>
                <a
                  href={business.phoneHref}
                  className="inline-flex min-h-11 items-center tabular-nums hover:text-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
                >
                  {business.phone}{' '}
                  <span className="text-xs text-[#F3EFE8]/55">(dummy)</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={business.phoneHref}
                aria-label="Call dummy phone number"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F3EFE8]/30 text-[#F3EFE8]  hover:bg-[#F3EFE8] hover:text-[#1B221F]"
              >
                <Icon name="Phone" className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${business.email}`}
                aria-label="Email dummy address"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F3EFE8]/30 text-[#F3EFE8]  hover:bg-[#F3EFE8] hover:text-[#1B221F]"
              >
                <Icon name="Mail" className="h-4 w-4" />
              </a>
              <a
                href="#/areas"
                aria-label="View Glasgow service areas"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F3EFE8]/30 text-[#F3EFE8]  hover:bg-[#F3EFE8] hover:text-[#1B221F]"
              >
                <Icon name="MapPin" className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Services with small Lucide line icons */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.18em] text-[#F3EFE8] uppercase">
              Services
            </h3>
            <ul className="space-y-1">
              {services.items.map((item) => (
                <li key={item.title}>
                  <a
                    href={`#/services/${item.slug}`}
                    className="inline-flex min-h-11 items-center gap-2.5 py-2 text-sm leading-snug text-[#F3EFE8]/78 hover:text-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
                  >
                    <Icon name={item.icon} className="h-3.5 w-3.5 shrink-0 text-[#F3EFE8]/85" />
                    <span>{item.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Areas in 2 compact sub-columns */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.18em] text-[#F3EFE8] uppercase">
              Areas
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-[#F3EFE8]/78">
              <ul className="space-y-1">
                {areasColA.map((area) => (
                  <li key={area.slug}>
                    <a
                      className="inline-flex min-h-11 items-center py-2 leading-snug hover:text-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
                      href={`#/areas/${area.slug}`}
                    >
                      {area.name}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1">
                {areasColB.map((area) => (
                  <li key={area.slug}>
                    <a
                      className="inline-flex min-h-11 items-center py-2 leading-snug hover:text-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
                      href={`#/areas/${area.slug}`}
                    >
                      {area.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.18em] text-[#F3EFE8] uppercase">
              Quick links
            </h3>
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center gap-2 py-2 text-sm leading-snug text-[#F3EFE8]/78 hover:text-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle copyright bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F3EFE8]/22 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[#F3EFE8]/72">{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-[#F3EFE8]/30 px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#F3EFE8] uppercase  hover:bg-[#F3EFE8] hover:text-[#1B221F]"
            >
              Back to top
              <Icon
                name="ArrowUp"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </Container>

      {/* Bottom centerpiece: scroll-triggered vertical paint-roller reveal wordmark */}
      <div className="mt-10 w-full overflow-x-clip px-5 pr-20 pb-8 md:mt-14 md:px-10 md:pr-24 md:pb-10">
        <div
          key={replayKey}
          ref={wordmarkRef}
          aria-label="Glasgow"
          className="relative inline-block overflow-visible"
        >
          {/* Base layer: unpainted ghost wall */}
          <span aria-hidden="true" className={`${wordmarkClasses} text-[#F3EFE8]/15`}>
            {footer.wordmark}
          </span>

          {/* Top layer: freshly painted gradient revealed by clip-path */}
          <span
            aria-hidden="true"
            className={`${wordmarkClasses} absolute inset-0 bg-gradient-to-r from-[#F3EFE8]/50 via-[#F3EFE8]/82 to-[#F3EFE8] bg-clip-text text-transparent`}
            style={{
              transform: painted ? 'scaleX(1)' : 'scaleX(0)',
              transformOrigin: 'left center',
              transition: `transform ${ROLLER_TRANSITION}`,
              willChange: reducedMotion ? 'auto' : 'transform',
            }}
          >
            {footer.wordmark}
          </span>

          {/* Synced vertical paint roller: leading edge flush with clip-path wipe */}
          <div
            aria-hidden={!rollerInteractive}
            className={`absolute top-0 right-0 bottom-0 left-0 flex items-stretch ${
              rollerInteractive ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            style={{
              transform: painted ? 'translate3d(100%, 0, 0)' : 'translate3d(0%, 0, 0)',
              transition: `transform ${ROLLER_TRANSITION}`,
              willChange: reducedMotion ? 'auto' : 'transform',
            }}
          >
            {rollerInteractive ? (
              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay paint roller animation"
                className="h-full w-auto shrink-0 cursor-pointer transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EFE8]"
              >
                <svg viewBox="0 0 92 104" fill="none" className="h-full w-auto shrink-0">
                  <defs>
                    <linearGradient id="rollerSleeve" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#F3EFE8" />
                      <stop offset="100%" stopColor="#F3EFE8" stopOpacity="0.82" />
                    </linearGradient>
                  </defs>
                  {/* Vertical roller sleeve flush with left edge (x=0) */}
                  <rect x="0" y="6" width="22" height="92" rx="7" fill="url(#rollerSleeve)" />
                  {/* Subtle vertical texture stripe inside sleeve */}
                  <rect
                    x="16"
                    y="10"
                    width="2"
                    height="84"
                    rx="1"
                    fill="#1B221F"
                    opacity="0.16"
                  />
                  {/* Bent wire frame connecting top and bottom of sleeve out to the right */}
                  <path
                    d="M11 6 V2 H38 V52 H50"
                    stroke="#F3EFE8"
                    strokeOpacity="0.88"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 98 V102 H38 V52"
                    stroke="#F3EFE8"
                    strokeOpacity="0.88"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Ergonomic handle extending right */}
                  <rect x="49" y="42" width="40" height="20" rx="8" fill="#F3EFE8" />
                  <circle cx="80" cy="52" r="2.6" fill="#1B221F" opacity="0.65" />
                </svg>
              </button>
            ) : (
              <svg viewBox="0 0 92 104" fill="none" className="h-full w-auto shrink-0">
                <defs>
                  <linearGradient id="rollerSleeve" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F3EFE8" />
                    <stop offset="100%" stopColor="#F3EFE8" stopOpacity="0.82" />
                  </linearGradient>
                </defs>
                <rect x="0" y="6" width="22" height="92" rx="7" fill="url(#rollerSleeve)" />
                <rect x="16" y="10" width="2" height="84" rx="1" fill="#1B221F" opacity="0.16" />
                <path
                  d="M11 6 V2 H38 V52 H50"
                  stroke="#F3EFE8"
                  strokeOpacity="0.88"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 98 V102 H38 V52"
                  stroke="#F3EFE8"
                  strokeOpacity="0.88"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="49" y="42" width="40" height="20" rx="8" fill="#F3EFE8" />
                <circle cx="80" cy="52" r="2.6" fill="#1B221F" opacity="0.65" />
              </svg>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}

