import { photoMarquee } from '../content.js'
import Reveal from '../components/Reveal.jsx'

export default function PhotoMarquee() {
  return (
    <section
      aria-label={photoMarquee.label}
      className="w-full bg-paper px-3 py-6 md:px-6 md:py-10"
    >
      <Reveal className="image-reveal relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#790B13] md:aspect-[21/9]">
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#790B13]/80 via-[#790B13]/35 to-[#790B13]/20"
        />

        {/* Seamless scrolling marquee band */}
        <div className="marquee-viewport absolute inset-0 flex items-center">
          <div
            className="marquee-track items-center"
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
                    <span className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-medium tracking-[-0.02em] whitespace-nowrap text-[#FFF0DC]">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FFF0DC]"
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
