import Section from '../components/ui/Section.jsx'
import ImageSlot from '../components/ImageSlot.jsx'
import { imageSlotPrompts, services } from '../content.js'
import { A, Breadcrumb, LinkCard, NotFound } from './pageUtils.jsx'

const existingServiceImages = {
  'domestic-painters': 'hero-glasgow-door.jpg',
  'commercial-painters': 'commercial-painting.jpg',
  'floor-sanding': 'floor-sanding.jpg',
  plastering: 'plastering-skimming.jpg',
}

export function ServiceDetailPage({ service }) {
  if (!service) return <NotFound />
  const related = services.items.filter(item => item.slug !== service.slug).slice(0, 3)
  const filename = existingServiceImages[service.slug] || `service-${service.slug}.jpg`

  return <>
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Breadcrumb><A href="#/">Home</A> / <A href="#/services">Services</A> / {service.title}</Breadcrumb>
          <p className="eyebrow mb-4">Service</p>
          <h1 className="heading-section font-semibold">{service.title} <span className="heading-accent">in Glasgow</span></h1>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">{service.summary}</p>
        </div>
        <div className="lg:col-span-6">
          <ImageSlot id={`service-${service.slug}`} targetPath={`src/assets/images/${filename}`} aspect="4:3" prompt={imageSlotPrompts.services[service.slug]} />
        </div>
      </div>
    </Section>
    <Section>
      <div className="grid gap-12 lg:grid-cols-2">
        <div><h2 className="heading-section">What’s included</h2><ul className="mt-6 space-y-4">{service.deliverables.map(item => <li key={item} className="flex gap-3 leading-relaxed"><span aria-hidden="true">&#10003;</span>{item}</li>)}</ul><A href="#/contact" className="mt-8 rounded-btn bg-accent px-5 font-semibold text-paper">Ask for a written quote &rarr;</A></div>
        <div><h2 className="heading-section">Common questions</h2><div className="mt-6 space-y-6">{service.faq.map(item => <article key={item.q}><h3 className="font-semibold">{item.q}</h3><p className="mt-2 leading-relaxed text-muted">{item.a}</p></article>)}</div></div>
      </div>
    </Section>
    <Section tone="surface" eyebrow="Related services" heading="More ways we can help"><div className="grid gap-5 sm:grid-cols-3">{related.map(item => <LinkCard key={item.slug} href={`#/services/${item.slug}`} title={item.title} text={item.summary} />)}</div></Section>
  </>
}

export default ServiceDetailPage
