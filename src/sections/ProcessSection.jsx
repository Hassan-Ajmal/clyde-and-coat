import { useState } from 'react'
import { process } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'

const [headingStart, headingEnd] = process.heading.split(process.headingItalic)

export default function ProcessSection() {
  const [openIndex, setOpenIndex] = useState(0)

  function handleToggle(index) {
    setOpenIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section
      id={process.id}
      className="scroll-mt-24 overflow-x-clip bg-[#790B13] text-[#FFF0DC]"
    >
      {/* 1. Top Band — Sticky Pill Accordion */}
      <div className="py-20 md:py-28 lg:py-32">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Left Column */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="eyebrow eyebrow-light mb-6">{process.eyebrow}</p>

              <h2 className="heading-section font-semibold text-balance text-[#FFF0DC]">
                {headingStart}
                <span className="font-display font-medium text-[#FFF0DC] italic">
                  {process.headingItalic}
                </span>
                {headingEnd}
              </h2>

              <p className="mt-6 max-w-md text-base leading-[1.65] text-[#FFF0DC]/72">
                {process.sub}
              </p>

              <a
                href={process.ctaHref}
                className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-[#FFF0DC] px-6 text-sm font-semibold tracking-[0.01em] text-[#790B13] transition-colors hover:bg-[#FFF0DC]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0DC]"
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
                    className="rounded-[20px] border border-[#FFF0DC]/20 bg-[#FFF0DC]/[0.03] transition-colors hover:border-[#FFF0DC]/35"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(index)}
                      className="flex min-h-12 w-full items-center justify-between gap-4 px-6 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0DC] sm:px-7 sm:py-5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FFF0DC]/55 tabular-nums">
                          {item.number}
                        </span>
                        <span className="font-display text-[1.45rem] leading-snug font-semibold tracking-[-0.015em] text-[#FFF0DC] sm:text-[1.65rem]">
                          {item.title}
                        </span>
                      </span>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FFF0DC]/24 text-[#FFF0DC]">
                        <Icon
                          name="Plus"
                          className={`h-4 w-4 transition-transform duration-300 ease-[var(--ease-editorial)] motion-reduce:transition-none ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-editorial)] motion-reduce:transition-none ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 pl-[3.65rem] text-sm leading-[1.65] text-[#FFF0DC]/72 sm:px-7 sm:pb-6 sm:pl-[3.9rem] sm:text-base">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Container>
      </div>

      {/* 2. Middle Band — Ghosted Outlined Marquee */}
      <div
        aria-hidden="true"
        className="marquee-viewport border-y border-[#FFF0DC]/15 py-6 md:py-8"
      >
        <div
          className="marquee-track items-center"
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
                      WebkitTextStroke: '1px rgba(255, 240, 220, 0.22)',
                    }}
                  >
                    {process.marqueeWord}
                  </span>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#FFF0DC]/30" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Bottom Band — 3 Overlapping Hairline Venn Circles */}
      <div className="py-16 md:py-24">
        <Container>
          <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-0">
            {process.items.map((step) => (
              <div
                key={step.number}
                className="flex h-64 w-64 shrink-0 flex-col items-center justify-center rounded-full border border-[#FFF0DC]/28 p-8 text-center md:-mx-6 md:h-72 md:w-72"
              >
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#FFF0DC]/65 tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-[1.6rem] leading-[1.1] font-semibold tracking-[-0.015em] text-[#FFF0DC]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[13rem] text-xs leading-relaxed text-[#FFF0DC]/72 sm:text-sm">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  )
}
