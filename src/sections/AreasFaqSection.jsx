import { useState } from 'react'
import { areas, faq, testimonials } from '../content.js'
import marqueeDecoratingImage from '../assets/images/marquee-decorating.jpg'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'
import Reveal from '../components/Reveal.jsx'

const [headingStart, headingEnd] = faq.heading.split(faq.headingItalic)

export default function AreasFaqSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const [pausedAreas, setPausedAreas] = useState(false)

  function handleToggle(index) {
    setOpenIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section className="overflow-x-clip bg-[#F3EFE8] text-[#1B221F]">
      <h2 className="sr-only">{areas.heading}</h2>
      {/* 1. Top Band — Mixed-Font Areas Marquee */}
      <div
        id={areas.id}
        className="scroll-mt-24 border-y border-[#1B221F]/15 py-10 md:py-14"
      >
        <Container className="mb-6 flex items-center justify-between gap-4">
          <Reveal as="p" className="eyebrow">{areas.eyebrow}</Reveal>
          <button
            type="button"
            aria-label={pausedAreas ? areas.resumeMarqueeLabel : areas.pauseMarqueeLabel}
            aria-pressed={pausedAreas}
            onClick={() => setPausedAreas((value) => !value)}
            className="inline-flex min-h-11 items-center rounded-full border border-[#1B221F]/35 px-3 text-xs font-semibold text-[#1B221F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B221F] motion-reduce:hidden"
          >
            <Icon name={pausedAreas ? 'Play' : 'Pause'} className="h-4 w-4" />
          </button>
        </Container>

        <div className="marquee-viewport w-full" aria-label={areas.heading} aria-hidden="true">
          <div
            className={`marquee-track items-center ${pausedAreas ? 'is-paused' : ''}`}
            style={{ '--marquee-duration': '34s' }}
          >
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                aria-hidden={copyIndex === 1}
                className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12"
              >
                {areas.items.map((area, index) => {
                  const isItalic = index % 2 === 1
                  return (
                    <span
                      key={`${copyIndex}-${area.slug}`}
                      className="flex shrink-0 items-center gap-8 md:gap-12"
                    >
                      <span
                        className={
                          isItalic
                            ? 'font-display text-[clamp(2.1rem,5vw,4.25rem)] leading-none font-medium tracking-[-0.015em] whitespace-nowrap text-[#1B221F] italic'
                            : 'font-sans text-[clamp(1.75rem,4vw,3.35rem)] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap text-[#1B221F]'
                        }
                      >
                        {area.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full bg-[#1E2723]/45"
                      />
                    </span>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Middle Band — FAQ Accordion + Wide Photo */}
      <div id={faq.id} className="scroll-mt-24 py-20 md:py-28">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="eyebrow mb-6">{faq.eyebrow}</p>
            <h2 className="heading-section font-semibold tracking-[-0.025em] text-balance text-[#1B221F]">
              {headingStart}
              <span className="heading-accent">{faq.headingItalic}</span>
              {headingEnd}
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left — 5-item accessible FAQ accordion */}
            <div className="border-b border-[#1B221F]/18 lg:col-span-7">
              {faq.items.map((item, index) => {
                const isOpen = openIndex === index
                const panelId = `faq-panel-${index + 1}`

                return (
                  <Reveal as="div" key={item.q} delay={index * 65} className="border-t border-[#1B221F]/18">
                    <h3 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(index)}
                        className="flex min-h-12 w-full items-center justify-between gap-4 py-5 text-left hover:text-[#1B221F]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B221F]"
                      >
                      <span className="font-display text-[1.4rem] leading-snug font-semibold tracking-[-0.015em] text-[#1B221F] sm:text-[1.6rem]">
                        {item.q}
                      </span>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#1B221F]/20 text-[#1B221F]">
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
                      <p className="max-w-2xl pb-6 text-sm leading-[1.65] text-[#1B221F]/72 sm:text-base">
                        {item.a}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            {/* Right — Wide framed interior photo */}
            <Reveal as="div" delay={120} className="lg:col-span-5">
              <div className="group image-reveal relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#1B221F]/15 bg-[#FAF7F2]">
                <img
                  src={marqueeDecoratingImage}
                  alt={faq.imageAlt}
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>

          {/* 3. Bottom Note — Clearly Labelled Placeholder Testimonials */}
          <div
            id={testimonials.id}
            className="mt-16 scroll-mt-24 border-t border-[#1B221F]/18 pt-12"
          >
            <Reveal as="p" className="eyebrow mb-6">{testimonials.eyebrow}</Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {testimonials.items.map((item, index) => (
                <Reveal
                  as="figure"
                  key={item.name}
                  delay={index * 70}
                  className="editorial-card-lift flex flex-col justify-between rounded-[20px] border border-[#1B221F]/15 p-6"
                >
                  <blockquote className="text-sm leading-[1.65] text-[#1B221F] sm:text-base">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-[#1B221F]/15 pt-4">
                    <p className="text-sm font-semibold text-[#1B221F]">{item.name}</p>
                    <p className="mt-0.5 text-xs text-[#1B221F]/72">{item.detail}</p>
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}




