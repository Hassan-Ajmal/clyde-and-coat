import { useEffect, useRef, useState } from 'react'
import { process } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'

const [headingStart, headingEnd] = process.heading.split(process.headingItalic)
const [mergedStart, mergedEnd] = process.mergedLabel.split(process.mergedLabelItalic)

const TRIANGLE_AT = 0.45
const MERGED_AT = 0.85

const clamp01 = (value) => Math.min(1, Math.max(0, value))
const lerp = (from, to, t) => from + (to - from) * t

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function pointAt(p, start, triangle, end) {
  if (p <= TRIANGLE_AT) {
    const t = easeInOutCubic(clamp01(p / TRIANGLE_AT))
    return { x: lerp(start.x, triangle.x, t), y: lerp(start.y, triangle.y, t) }
  }
  const t = easeInOutCubic(clamp01((p - TRIANGLE_AT) / (MERGED_AT - TRIANGLE_AT)))
  return { x: lerp(triangle.x, end.x, t), y: lerp(triangle.y, end.y, t) }
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = (event) => setMatches(event.matches)
    setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

function VennHeading({ className = '' }) {
  return (
    <h2 className={`heading-section font-semibold text-balance text-[#F3EFE8] ${className}`}>
      {headingStart}
      <span className="font-display font-medium text-[#F3EFE8] italic">
        {process.headingItalic}
      </span>
      {headingEnd}
    </h2>
  )
}

function MergedLabel({ className = '' }) {
  return (
    <span
      className={`block text-center font-display text-[1.9rem] leading-[1.04] font-medium tracking-[-0.02em] text-balance text-[#F3EFE8] md:text-[2.6rem] ${className}`}
    >
      {mergedStart}
      <em className="italic">{process.mergedLabelItalic}</em>
      {mergedEnd}
    </span>
  )
}

function VennQuoteLink({ className = '', style }) {
  return (
    <a
      href={process.ctaHref}
      style={style}
      className={`group inline-flex min-h-12 items-center gap-3 rounded-full text-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EFE8] ${className}`}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F3EFE8]/40  duration-300 group-hover:bg-[#F3EFE8] group-hover:text-[#1B221F] group-focus-visible:bg-[#F3EFE8] group-focus-visible:text-[#1B221F]">
        <Icon name="ArrowDown" className="h-5 w-5" />
      </span>
      <span className="text-sm font-semibold tracking-[0.01em]">{process.ctaLabel}</span>
    </a>
  )
}

function StaticVennBand() {
  return (
    <div className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col items-center text-center">
          <VennHeading />
          <div className="relative mt-10 flex h-56 w-56 items-center justify-center rounded-full border border-[#F3EFE8]/35 md:h-72 md:w-72">
            <MergedLabel className="px-5" />
          </div>
          <VennQuoteLink className="mt-8" />
        </div>
      </Container>
    </div>
  )
}

function VennMergeBand() {
  const wrapperRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const isMobile = useMediaQuery('(max-width: 767px)')

  useEffect(() => {
    if (reducedMotion) return undefined
    const wrapper = wrapperRef.current
    if (!wrapper) return undefined

    let frame = 0

    const measure = () => {
      frame = 0
      const rect = wrapper.getBoundingClientRect()
      const travel = rect.height - window.innerHeight
      const next = travel > 0 ? clamp01(-rect.top / travel) : 0
      setProgress(next)
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [reducedMotion])

  if (reducedMotion) return <StaticVennBand />

  const p = progress
  const labelsOpacity = 1 - clamp01((p - 0.2) / 0.2)
  const mergedOpacity = clamp01((p - 0.55) / 0.25)
  const ctaOpacity = clamp01((p - 0.72) / 0.23)

  const spread = isMobile ? 80 : 170
  const circles = [
    { start: { x: -spread, y: 0 }, triangle: { x: -70, y: 25 }, end: { x: 0, y: 0 } },
    { start: { x: 0, y: 0 }, triangle: { x: 0, y: -45 }, end: { x: 0, y: 0 } },
    { start: { x: spread, y: 0 }, triangle: { x: 70, y: 25 }, end: { x: 0, y: 0 } },
  ]
  const steps = process.items.slice(0, 3)

  return (
    <div ref={wrapperRef} className="relative h-[220vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-5">
        <VennHeading className="mb-2 text-center md:mb-4" />

        <div className="relative h-96 w-full md:h-[26rem]">
          {steps.map((step, index) => {
            const config = circles[index]
            const { x, y } = pointAt(p, config.start, config.triangle, config.end)

            return (
              <div
                key={`circle-${step.number}`}
                aria-hidden="true"
                className="absolute inset-0 m-auto h-56 w-56 rounded-full border border-[#F3EFE8]/35 md:h-72 md:w-72"
                style={{
                  transform: `translate3d(${x}px, ${y}px, 0)`,
                  willChange: 'transform',
                }}
              />
            )
          })}

          {steps.map((step, index) => {
            const offsetX = circles[index].start.x
            const transform = isMobile
              ? `translate3d(calc(-50% + ${offsetX}px), 132px, 0)`
              : `translate3d(calc(-50% + ${offsetX}px), -50%, 0)`

            return (
              <div
                key={`label-${step.number}`}
                className="pointer-events-none absolute top-1/2 left-1/2 w-24 text-center md:w-44"
                style={{
                  transform,
                  opacity: labelsOpacity,
                  visibility: labelsOpacity > 0.001 ? 'visible' : 'hidden',
                  willChange: 'opacity',
                }}
              >
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#F3EFE8]/65 tabular-nums md:text-[11px]">
                  {step.number}
                </span>
                <span className="mt-1.5 block font-display text-[1.05rem] leading-[1.08] font-semibold tracking-[-0.01em] text-[#F3EFE8] md:mt-2 md:text-[1.6rem]">
                  {step.title}
                </span>
              </div>
            )
          })}

          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{
              opacity: mergedOpacity,
              visibility: mergedOpacity > 0.001 ? 'visible' : 'hidden',
            }}
          >
            <MergedLabel className="w-48 md:w-60" />
          </div>
        </div>

        <div className="flex h-12 items-center justify-center">
          <VennQuoteLink
            style={{
              opacity: ctaOpacity,
              visibility: ctaOpacity > 0.001 ? 'visible' : 'hidden',
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default function ProcessSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const [pausedMarquee, setPausedMarquee] = useState(false)

  function handleToggle(index) {
    setOpenIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section
      id={process.id}
      className="scroll-mt-24 overflow-x-clip bg-[#1E2723] text-[#F3EFE8]"
    >
      {/* 1. Top Band — Sticky Pill Accordion */}
      <div className="py-20 md:py-28 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Left Column */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="eyebrow eyebrow-light mb-6">{process.eyebrow}</p>

              <h2 className="heading-section font-semibold text-balance text-[#F3EFE8]">
                {headingStart}
                <span className="font-display font-medium text-[#F3EFE8] italic">
                  {process.headingItalic}
                </span>
                {headingEnd}
              </h2>

              <p className="mt-6 max-w-md text-base leading-[1.65] text-[#F3EFE8]/72">
                {process.sub}
              </p>

              <a
                href={process.ctaHref}
                className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-[#F3EFE8] px-6 text-sm font-semibold tracking-[0.01em] text-[#1E2723]  hover:bg-[#F3EFE8]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
              >
                <span>{process.ctaLabel}</span>
                <Icon
                  name="ArrowRight"
                  className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-0.5"
                />
              </a>
            </div>

            {/* Right Accordion Column */}
            <div className="space-y-4 lg:col-span-7">
              {process.accordion.map((item, index) => {
                const isOpen = openIndex === index
                const panelId = `process-panel-${item.number}`

                return (
                  <div
                    key={item.number}
                    className="rounded-[20px] border border-[#F3EFE8]/20 bg-[#F3EFE8]/[0.03]  hover:border-[#F3EFE8]/35"
                  >
                    <h3 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(index)}
                        className="flex min-h-12 w-full items-center justify-between gap-4 px-6 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8] sm:px-7 sm:py-5"
                      >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F3EFE8]/55 tabular-nums">
                          {item.number}
                        </span>
                        <span className="font-display text-[1.45rem] leading-snug font-semibold tracking-[-0.015em] text-[#F3EFE8] sm:text-[1.65rem]">
                          {item.title}
                        </span>
                      </span>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F3EFE8]/24 text-[#F3EFE8]">
                        <Icon
                          name="Plus"
                          className={`h-4 w-4 transition-transform duration-300 ease-[var(--ease-editorial)] motion-reduce:transition-none ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      hidden={!isOpen}
                    >
                      <p className="px-6 pb-6 pl-[3.65rem] text-sm leading-[1.65] text-[#F3EFE8]/72 sm:px-7 sm:pb-6 sm:pl-[3.9rem] sm:text-base">
                        {item.text}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Container>
      </div>

      {/* 2. Middle Band — Ghosted Outlined Marquee */}
      <div className="relative border-y border-[#F3EFE8]/15 py-6 md:py-8">
        <button
          type="button"
          aria-label={pausedMarquee ? process.resumeMarqueeLabel : process.pauseMarqueeLabel}
          aria-pressed={pausedMarquee}
          onClick={() => setPausedMarquee((value) => !value)}
          className="absolute top-2 right-4 z-10 inline-flex min-h-11 items-center rounded-full border border-[#F3EFE8]/45 bg-[#1E2723] px-3 text-xs font-semibold text-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8] motion-reduce:hidden"
        >
          {pausedMarquee ? process.resumeMarqueeLabel : process.pauseMarqueeLabel}
        </button>
        <div aria-hidden="true" className="marquee-viewport">
        <div
          className={`marquee-track items-center ${pausedMarquee ? 'is-paused' : ''}`}
          style={{ '--marquee-duration': '32s' }}
        >
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14"
            >
              {[0, 1, 2].map((repeatIndex) => (
                <span
                  key={`${copyIndex}-${repeatIndex}`}
                  className="flex shrink-0 items-center gap-10 md:gap-14"
                >
                  <span
                    className="font-sans text-[clamp(3.25rem,9.5vw,8rem)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap uppercase"
                    style={{
                      color: 'transparent',
                      WebkitTextStroke: '1px rgba(243, 239, 232, 0.22)',
                    }}
                  >
                    {process.marqueeWord}
                  </span>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#F3EFE8]/30" />
                </span>
              ))}
            </div>
          ))}
        </div>
        </div>
      </div>

      {/* 3. Bottom Band — Scroll-Scrubbed Sticky Venn Merge */}
      <VennMergeBand />
    </section>
  )
}
