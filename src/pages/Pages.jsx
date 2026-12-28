import Section from '../components/ui/Section.jsx'
import ImageSlot from '../components/ImageSlot.jsx'
import { LinkCard, NotFound } from './pageUtils.jsx'
import { areas, services, faq, imageSlotPrompts } from '../content.js'

export function HomePage({ children }) { return <>{children}</> }

export function ServicesPage() {
  return <>
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6"><p className="eyebrow mb-4">What we do</p><h1 className="heading-section font-semibold">Services for homes and <span className="heading-accent">working spaces</span></h1><p className="mt-5 max-w-xl leading-relaxed text-muted">Explore painting, decorating and the trades that can sit alongside them. Every project starts with a written quote.</p></div>
        <div className="lg:col-span-6"><ImageSlot id="services-overview" targetPath="src/assets/images/services-overview.jpg" aspect="4:3" prompt={imageSlotPrompts.overview.services} /></div>
      </div>
    </Section>
    <Section eyebrow="Full service list" heading="Choose a service"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.items.map(s => <LinkCard key={s.slug} href={`#/services/${s.slug}`} title={s.title} text={s.summary} />)}</div></Section>
  </>
}

export function AreasPage() {
  return <>
    <Section><div className="grid items-center gap-10 lg:grid-cols-12"><div className="lg:col-span-6"><p className="eyebrow mb-4">Areas we cover</p><h1 className="heading-section font-semibold">Glasgow and <span className="heading-accent">nearby towns</span></h1><p className="mt-5 max-w-xl leading-relaxed text-muted">Choose an area to see the services available there. If yours is nearby, get in touch and we can discuss the project.</p></div><div className="lg:col-span-6"><ImageSlot id="areas-overview" targetPath="src/assets/images/areas-overview.jpg" aspect="4:3" prompt={imageSlotPrompts.overview.areas} /></div></div></Section>
    <Section eyebrow="Local coverage" heading="Find your area"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{areas.items.map(a => <LinkCard key={a.slug} href={`#/areas/${a.slug}`} title={a.name} text={a.summary} />)}</div></Section>
  </>
}

export function FaqPage() {
  return <><Section><div className="grid items-center gap-10 lg:grid-cols-12"><div className="lg:col-span-6"><p className="eyebrow mb-4">{faq.eyebrow}</p><h1 className="heading-section font-semibold">Frequently asked <span className="heading-accent">questions</span></h1><p className="mt-5 max-w-xl leading-relaxed text-muted">Practical answers about quotes, preparation and the work we take on.</p></div><div className="lg:col-span-6"><ImageSlot id="faq-overview" targetPath="src/assets/images/marquee-decorating.jpg" aspect="4:3" prompt={imageSlotPrompts.overview.faq} /></div></div></Section><Section>{faq.items.map(item => <article key={item.q} className="border-b border-line py-6"><h2 className="font-display text-2xl font-semibold">{item.q}</h2><p className="mt-3 max-w-3xl leading-relaxed text-muted">{item.a}</p></article>)}</Section></>
}

export function ContactPage({ children }) {
  return <><Section><div className="grid items-center gap-10 lg:grid-cols-12"><div className="lg:col-span-6"><p className="eyebrow mb-4">Contact</p><h1 className="heading-section font-semibold">Let’s talk about <span className="heading-accent">your project</span></h1><p className="mt-5 max-w-xl leading-relaxed text-muted">Tell us about the space and the work needed. We’ll follow up with a clear written quote before anything begins.</p></div><div className="lg:col-span-6"><ImageSlot id="contact-overview" targetPath="src/assets/images/contact-overview.jpg" aspect="4:3" prompt={imageSlotPrompts.overview.contact} /></div></div></Section>{children}</>
}

