import Section from '../components/ui/Section.jsx'
import { LinkCard } from './pageUtils.jsx'
import Reveal from '../components/Reveal.jsx'
import { areas, services, faq, imageSlotPrompts } from '../content.js'
import servicesOverview from '../assets/images/services-overview.jpg'
import areasOverview from '../assets/images/areas-overview.jpg'
import marqueeDecorating from '../assets/images/marquee-decorating.jpg'
import contactOverview from '../assets/images/contact-overview.jpg'

export function HomePage({ children }) {
  return <>{children}</>
}

export function ServicesPage() {
  return (
    <>
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow mb-4">What we do</p>
            <h1 tabIndex={-1} className="heading-section font-semibold">
              Services for homes and <span className="heading-accent">working spaces</span>
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Explore painting, decorating and the trades that can sit alongside them. Every project starts with a written quote.
            </p>
          </Reveal>
          <Reveal delay={90} className="image-reveal group lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#1B221F]/15 bg-[#FAF7F2]">
              <img
                src={servicesOverview}
                alt={imageSlotPrompts.overview.services}
                width="1200"
                height="900"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </Section>
      <Section eyebrow="Full service list" heading="Choose a service">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((s, index) => (
            <Reveal key={s.slug} delay={index * 65}><LinkCard href={`#/services/${s.slug}`} title={s.title} text={s.summary} /></Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}

export function AreasPage() {
  return (
    <>
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow mb-4">Areas we cover</p>
            <h1 tabIndex={-1} className="heading-section font-semibold">
              Glasgow and <span className="heading-accent">nearby towns</span>
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Choose an area to see the services available there. If yours is nearby, get in touch and we can discuss the project.
            </p>
          </Reveal>
          <Reveal delay={90} className="image-reveal group lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#1B221F]/15 bg-[#FAF7F2]">
              <img
                src={areasOverview}
                alt={imageSlotPrompts.overview.areas}
                width="1200"
                height="900"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </Section>
      <Section eyebrow="Local coverage" heading="Find your area">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.items.map((a, index) => (
            <Reveal key={a.slug} delay={index * 65}><LinkCard href={`#/areas/${a.slug}`} title={a.name} text={a.summary} /></Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}

export function FaqPage() {
  return (
    <>
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow mb-4">{faq.eyebrow}</p>
            <h1 tabIndex={-1} className="heading-section font-semibold">
              Frequently asked <span className="heading-accent">questions</span>
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Practical answers about quotes, preparation and the work we take on.
            </p>
          </Reveal>
          <Reveal delay={90} className="image-reveal group lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#1B221F]/15 bg-[#FAF7F2]">
              <img
                src={marqueeDecorating}
                alt={imageSlotPrompts.overview.faq}
                width="1200"
                height="900"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </Section>
      <Section>
        {faq.items.map((item, index) => (
          <Reveal as="article" key={item.q} delay={index * 65} className="border-b border-line py-6">
            <h2 className="font-display text-2xl font-semibold">{item.q}</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted">{item.a}</p>
          </Reveal>
        ))}
      </Section>
    </>
  )
}

export function ContactPage({ children }) {
  return (
    <>
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow mb-4">Contact</p>
            <h1 tabIndex={-1} className="heading-section font-semibold">
              Let’s talk about <span className="heading-accent">your project</span>
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Tell us about the space and the work needed. We’ll follow up with a clear written quote before anything begins.
            </p>
          </Reveal>
          <Reveal delay={90} className="image-reveal group lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#1B221F]/15 bg-[#FAF7F2]">
              <img
                src={contactOverview}
                alt={imageSlotPrompts.overview.contact}
                width="1200"
                height="900"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </Section>
      {children}
    </>
  )
}
