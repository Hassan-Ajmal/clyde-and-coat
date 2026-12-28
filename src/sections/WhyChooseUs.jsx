import { features } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'
import Reveal from '../components/Reveal.jsx'

const [headingStart, headingEnd] = features.heading.split(features.headingItalic)

export default function WhyChooseUs() {
  return (
    <section
      id={features.id}
      className="scroll-mt-24 bg-[#FFF0DC] py-20 text-[#790B13] md:py-28 lg:py-32"
    >
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-6">{features.eyebrow}</p>
            <h2 className="heading-section font-semibold tracking-[-0.025em] text-balance text-[#790B13]">
              {headingStart}
              <span className="heading-accent">{features.headingItalic}</span>
              {headingEnd}
            </h2>
          </div>

          <a
            href={features.ctaHref}
            className="group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-[#790B13] px-6 text-sm font-semibold tracking-[0.01em] text-[#FFF0DC] transition-colors hover:bg-[#790B13]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
          >
            <span>{features.ctaLabel}</span>
            <Icon
              name="ArrowRight"
              className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {features.items.map((item, index) => (
            <Reveal
              as="div"
              key={item.title}
              delay={index * 75}
              className="editorial-card-lift border-t border-[#790B13]/18 pt-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#790B13]/18 text-[#790B13]">
                <Icon name={item.icon} className="h-5 w-5 text-[#790B13]" />
              </span>
              <h3 className="mt-5 font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.015em] text-[#790B13]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-[#790B13]/72 sm:text-base">
                {item.text}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

