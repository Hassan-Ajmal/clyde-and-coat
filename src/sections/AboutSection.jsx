import { useEffect, useRef, useState } from 'react'
import { about } from '../content.js'
import plasteringSkimmingImage from '../assets/images/plastering-skimming.jpg'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'
import Reveal from '../components/Reveal.jsx'

const [headingStart, headingEnd] = about.heading.split(about.headingItalic)

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function CountUpValue({ target, active, reducedMotion }) {
  const [count, setCount] = useState(reducedMotion ? target : 0)

  useEffect(() => {
    if (!active) return
    if (reducedMotion) {
      setCount(target)
      return
    }

    let rafId = 0
    const duration = 900
    const startTime = performance.now()

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [active, target, reducedMotion])

  return <>{count}</>
}

export default function AboutSection() {
  const statsRef = useRef(null)
  const [reducedMotion] = useState(getPrefersReducedMotion)
  const [expanded, setExpanded] = useState(false)
  const [statsVisible, setStatsVisible] = useState(reducedMotion)

  useEffect(() => {
    if (reducedMotion || statsVisible) return
    const node = statsRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setStatsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [reducedMotion, statsVisible])

  return (
    <section
      id={about.id}
      className="scroll-mt-24 bg-[#FFF0DC] py-20 text-[#790B13] md:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: editorial copy + expandable detail + count-up stat rows */}
          <Reveal as="div" className="lg:col-span-6">
            <p className="eyebrow mb-6">{about.eyebrow}</p>

            <h2 className="heading-section font-semibold text-balance text-[#790B13]">
              {headingStart}
              <span className="heading-accent">{about.headingItalic}</span>
              {headingEnd}
            </h2>

            <p className="mt-6 max-w-xl text-base leading-[1.65] text-[#790B13]/72">
              {about.text}
            </p>

            {expanded && (
              <p
                id="about-more-copy"
                className="mt-4 max-w-xl text-base leading-[1.65] text-[#790B13]/72"
              >
                {about.moreText}
              </p>
            )}

            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="about-more-copy"
              onClick={() => setExpanded((prev) => !prev)}
              className="group mt-6 inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[#790B13]/22 px-5 py-2 text-sm font-semibold tracking-[0.01em] text-[#790B13] transition-colors hover:border-[#790B13] hover:bg-[#790B13] hover:text-[#FFF0DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
            >
              <span>{expanded ? about.readLessLabel : about.readMoreLabel}</span>
              <Icon
                name="Plus"
                className={`h-4 w-4 transition-transform duration-300 ease-[var(--ease-editorial)] ${
                  expanded ? 'rotate-45' : ''
                }`}
              />
            </button>

            <dl
              ref={statsRef}
              className="mt-12 border-b border-[#790B13]/18"
            >
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="grid grid-cols-1 items-baseline gap-1 border-t border-[#790B13]/18 py-6 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-none font-semibold tracking-[-0.02em] text-[#790B13] tabular-nums sm:col-span-5">
                    {typeof stat.value === 'number' ? (
                      <CountUpValue
                        target={stat.value}
                        active={statsVisible}
                        reducedMotion={reducedMotion}
                      />
                    ) : (
                      stat.display
                    )}
                  </dt>
                  <dd className="text-sm font-medium tracking-[0.01em] text-[#790B13]/72 sm:col-span-7 sm:text-base">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right column: tall rounded-[28px] aspect-[4/5] photo */}
          <Reveal as="div" delay={100} className="lg:col-span-6">
            <div className="group image-reveal relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#790B13]/5">
              <img
                src={plasteringSkimmingImage}
                alt={about.imageAlt}
                width="1200"
                height="1500"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
