import { useState } from 'react'
import { photoMarquee } from '../content.js'
import Reveal from '../components/Reveal.jsx'

export default function PhotoMarquee() {
  const [paused, setPaused] = useState(false)
  return (
    <section
      aria-label={photoMarquee.label}
      className="w-full bg-paper px-3 py-6 md:px-6 md:py-10"
    >
      <Reveal className="image-reveal relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#1E2723] md:aspect-[21/9]">
        <button
          type="button"
          aria-label={paused ? photoMarquee.resumeLabel : photoMarquee.pauseLabel}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="absolute top-4 right-4 z-20 inline-flex min-h-11 items-center rounded-full border border-[#F3EFE8]/55 bg-[#1E2723]/80 px-4 text-xs font-semibold text-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8] motion-reduce:hidden"
        >
          {paused ? photoMarquee.resumeLabel : photoMarquee.pauseLabel}
        </button>
        <img
          src={photoMarquee.image}
          alt={photoMarquee.imageAlt}
          width="1440"
          height="810"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />

        {/* Deep burgundy gradient scrim for crisp editorial contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B221F]/80 via-[#1B221F]/35 to-[#1B221F]/20"
        />

        {/* Seamless scrolling marquee band */}
        <div className="marquee-viewport absolute inset-0 flex items-center">
          <div
            className={`marquee-track items-center ${paused ? 'is-paused' : ''}`}
            style={{ '--marquee-duration': '28s' }}
          >
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                aria-hidden={copyIndex === 1}
                className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
              >
                {photoMarquee.items.map((item) => (
                  <span
                    key={`${copyIndex}-${item}`}
                    className="flex shrink-0 items-center gap-8 sm:gap-12"
                  >
                    <span className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-medium tracking-[-0.02em] whitespace-nowrap text-[#F3EFE8]">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F3EFE8]"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
