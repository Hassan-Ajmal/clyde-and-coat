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
    <footer className="scroll-mt-24 border-t border-[#FFF0DC]/22 bg-[#790B13] pt-20 text-[#FFF0DC] md:pt-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Column 1: Dummy contact details + circular icon buttons */}
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-[#FFF0DC]">
              Clyde <span className="font-medium italic">&amp;</span> Coat
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#FFF0DC]/78">
              {footer.location}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-[#FFF0DC]/78">
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="transition-colors hover:text-[#FFF0DC]"
                >
                  {business.email}{' '}
                  <span className="text-xs text-[#FFF0DC]/55">(dummy)</span>
                </a>
              </li>
              <li>
                <a
                  href={business.phoneHref}
                  className="tabular-nums transition-colors hover:text-[#FFF0DC]"
                >
                  {business.phone}{' '}
                  <span className="text-xs text-[#FFF0DC]/55">(dummy)</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={business.phoneHref}
                aria-label="Call dummy phone number"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF0DC]/30 text-[#FFF0DC] transition-colors hover:bg-[#FFF0DC] hover:text-[#790B13]"
              >
                <Icon name="Phone" className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${business.email}`}
                aria-label="Email dummy address"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF0DC]/30 text-[#FFF0DC] transition-colors hover:bg-[#FFF0DC] hover:text-[#790B13]"
              >
                <Icon name="Mail" className="h-4 w-4" />
              </a>
              <a
                href="#/areas"
                aria-label="View Glasgow service areas"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF0DC]/30 text-[#FFF0DC] transition-colors hover:bg-[#FFF0DC] hover:text-[#790B13]"
              >
                <Icon name="MapPin" className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Services with small Lucide line icons */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.18em] text-[#FFF0DC] uppercase">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.items.map((item) => (
                <li key={item.title}>
                  <a
                    href={`#/services/${item.slug}`}
                    className="inline-flex items-center gap-2.5 text-sm text-[#FFF0DC]/78 transition-colors hover:text-[#FFF0DC]"
                  >
                    <Icon name={item.icon} className="h-3.5 w-3.5 shrink-0 text-[#FFF0DC]/85" />
                    <span>{item.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Areas in 2 compact sub-columns */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.18em] text-[#FFF0DC] uppercase">
              Areas
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#FFF0DC]/78">
              <ul className="space-y-2.5">
                {areasColA.map((area) => (
                  <li key={area.slug}><a className="inline-flex min-h-11 items-center hover:text-[#FFF0DC]" href={`#/areas/${area.slug}`}>{area.name}</a></li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {areasColB.map((area) => (
                  <li key={area.slug}><a className="inline-flex min-h-11 items-center hover:text-[#FFF0DC]" href={`#/areas/${area.slug}`}>{area.name}</a></li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.18em] text-[#FFF0DC] uppercase">
              Quick links
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-[#FFF0DC]/78 transition-colors hover:text-[#FFF0DC]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle copyright bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FFF0DC]/22 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[#FFF0DC]/72">{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#/"
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[#FFF0DC]/30 px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#FFF0DC] uppercase transition-colors hover:bg-[#FFF0DC] hover:text-[#790B13]"
            >
              Back to top
              <Icon
                name="ArrowUp"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </a>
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
          <span aria-hidden="true" className={`${wordmarkClasses} text-[#FFF0DC]/15`}>
            {footer.wordmark}
          </span>

          {/* Top layer: freshly painted gradient revealed by clip-path */}
          <span
            aria-hidden="true"
            className={`${wordmarkClasses} absolute inset-0 bg-gradient-to-r from-[#FFF0DC]/50 via-[#FFF0DC]/82 to-[#FFF0DC] bg-clip-text text-transparent`}
            style={{
              clipPath: painted ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: `clip-path ${ROLLER_TRANSITION}`,
              willChange: reducedMotion ? 'auto' : 'clip-path',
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
                className="h-full w-auto shrink-0 cursor-pointer transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF0DC]"
              >
                <svg viewBox="0 0 92 104" fill="none" className="h-full w-auto shrink-0">
                  <defs>
                    <linearGradient id="rollerSleeve" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FFF0DC" />
                      <stop offset="100%" stopColor="#FFF0DC" stopOpacity="0.82" />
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
                    fill="#790B13"
                    opacity="0.16"
                  />
                  {/* Bent wire frame connecting top and bottom of sleeve out to the right */}
                  <path
                    d="M11 6 V2 H38 V52 H50"
                    stroke="#FFF0DC"
                    strokeOpacity="0.88"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 98 V102 H38 V52"
                    stroke="#FFF0DC"
                    strokeOpacity="0.88"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Ergonomic handle extending right */}
                  <rect x="49" y="42" width="40" height="20" rx="8" fill="#FFF0DC" />
                  <circle cx="80" cy="52" r="2.6" fill="#790B13" opacity="0.65" />
                </svg>
              </button>
            ) : (
              <svg viewBox="0 0 92 104" fill="none" className="h-full w-auto shrink-0">
                <defs>
                  <linearGradient id="rollerSleeve" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#FFF0DC" />
                    <stop offset="100%" stopColor="#FFF0DC" stopOpacity="0.82" />
                  </linearGradient>
                </defs>
                <rect x="0" y="6" width="22" height="92" rx="7" fill="url(#rollerSleeve)" />
                <rect x="16" y="10" width="2" height="84" rx="1" fill="#790B13" opacity="0.16" />
                <path
                  d="M11 6 V2 H38 V52 H50"
                  stroke="#FFF0DC"
                  strokeOpacity="0.88"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 98 V102 H38 V52"
                  stroke="#FFF0DC"
                  strokeOpacity="0.88"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="49" y="42" width="40" height="20" rx="8" fill="#FFF0DC" />
                <circle cx="80" cy="52" r="2.6" fill="#790B13" opacity="0.65" />
              </svg>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}

