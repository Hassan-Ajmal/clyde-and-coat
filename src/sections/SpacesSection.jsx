import { useState } from 'react'
import { spaces } from '../content.js'
import floorSandingImage from '../assets/images/floor-sanding.jpg'
import heroGlasgowDoorImage from '../assets/images/hero-glasgow-door.jpg'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'
import Reveal from '../components/Reveal.jsx'

const rowImages = {
  interiors: floorSandingImage,
  exteriors: heroGlasgowDoorImage,
}

export default function SpacesSection() {
  const [expanded, setExpanded] = useState({})

  function toggleRow(id) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section
      id={spaces.id}
      className="scroll-mt-24 border-t border-[#790B13]/15 bg-[#FFF0DC] py-20 text-[#790B13] md:py-28 lg:py-32"
    >
      <Container>
        {/* Two alternating 2-column splits */}
        <div className="space-y-20 md:space-y-28">
          {spaces.rows.map((row, index) => {
            const [headingStart, headingEnd] = row.heading.split(row.headingItalic)
            const isOpen = Boolean(expanded[row.id])
            const imageFirst = index === 0

            return (
              <Reveal
                as="div"
                key={row.id}
                delay={index * 80}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`lg:col-span-6 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#790B13]/15 bg-[#790B13]/5">
                    <img
                      src={rowImages[row.id]}
                      alt={row.imageAlt}
                      width="1200"
                      height="900"
                      loading="lazy"
                      decoding="async"
                      className="image-reveal h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <p className="eyebrow mb-6">{row.eyebrow}</p>

                  <h2 className="heading-section font-semibold text-balance text-[#790B13]">
                    {headingStart}
                    <span className="heading-accent">{row.headingItalic}</span>
                    {headingEnd}
                  </h2>

                  <p className="mt-6 max-w-xl text-base leading-[1.65] text-[#790B13]/72">
                    {row.text}
                  </p>

                  {isOpen && (
                    <p
                      id={`spaces-more-${row.id}`}
                      className="mt-4 max-w-xl text-base leading-[1.65] text-[#790B13]/72"
                    >
                      {row.moreText}
                    </p>
                  )}

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`spaces-more-${row.id}`}
                    onClick={() => toggleRow(row.id)}
                    className="group mt-6 inline-flex h-12 items-center gap-2.5 rounded-full border border-[#790B13]/22 px-6 text-sm font-semibold tracking-[0.01em] text-[#790B13] transition-colors hover:border-[#790B13] hover:bg-[#790B13] hover:text-[#FFF0DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
                  >
                    <span>
                      {isOpen ? spaces.readLessLabel : spaces.readMoreLabel}
                    </span>
                    <Icon
                      name="Plus"
                      className={`h-4 w-4 transition-transform duration-300 ease-[var(--ease-editorial)] ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Two side-by-side Portal Cards */}
        <div className="mt-20 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-2">
          {spaces.portals.map((portal, index) => (
            <Reveal
              as="a"
              key={portal.title}
              href={portal.href}
              delay={index * 70}
              className="group editorial-card-lift flex min-h-[220px] flex-col justify-between rounded-[28px] border border-[#FFF0DC]/18 bg-[#790B13] p-8 text-[#FFF0DC] transition-colors hover:bg-[#790B13]/92 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#790B13] md:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow eyebrow-light">{portal.eyebrow}</p>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FFF0DC]/28 text-[#FFF0DC]">
                  <Icon
                    name="ArrowUpRight"
                    className="h-5 w-5 transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.04] font-semibold tracking-[-0.025em] text-[#FFF0DC]">
                  {portal.title}
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#FFF0DC]/78 sm:text-base">
                  {portal.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

