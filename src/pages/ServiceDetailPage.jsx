import Section from '../components/ui/Section.jsx'
import { imageSlotPrompts, services } from '../content.js'
import { A, Breadcrumb, LinkCard, NotFound } from './pageUtils.jsx'
import Reveal from '../components/Reveal.jsx'
import heroGlasgowDoor from '../assets/images/hero-glasgow-door.jpg'
import commercialPainting from '../assets/images/commercial-painting.jpg'
import floorSanding from '../assets/images/floor-sanding.jpg'
import tilingScaffolding from '../assets/images/service-tiling-and-scaffolding.jpg'
import stoneCleaning from '../assets/images/service-stone-cleaning.jpg'
import plasteringSkimming from '../assets/images/plastering-skimming.jpg'
import joinery from '../assets/images/service-joinery.jpg'
import electricians from '../assets/images/service-electricians.jpg'
import plumbing from '../assets/images/service-plumbing.jpg'

const serviceImages = {
  'domestic-painters': { src: heroGlasgowDoor, filename: 'hero-glasgow-door.jpg' },
  'commercial-painters': { src: commercialPainting, filename: 'commercial-painting.jpg' },
  'floor-sanding': { src: floorSanding, filename: 'floor-sanding.jpg' },
  'tiling-and-scaffolding': { src: tilingScaffolding, filename: 'service-tiling-and-scaffolding.jpg' },
  'stone-cleaning': { src: stoneCleaning, filename: 'service-stone-cleaning.jpg' },
  plastering: { src: plasteringSkimming, filename: 'plastering-skimming.jpg' },
  joinery: { src: joinery, filename: 'service-joinery.jpg' },
  electricians: { src: electricians, filename: 'service-electricians.jpg' },
  plumbing: { src: plumbing, filename: 'service-plumbing.jpg' },
}

export function ServiceDetailPage({ service }) {
  if (!service) return <NotFound />
  const related = services.items.filter((item) => item.slug !== service.slug).slice(0, 3)
  const asset = serviceImages[service.slug]

  return (
    <>
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal as="div" className="lg:col-span-6">
            <Breadcrumb>
              <A href="#/">Home</A> / <A href="#/services">Services</A> / {service.title}
            </Breadcrumb>
            <p className="eyebrow mb-4">Service</p>
            <h1 className="heading-section font-semibold">
              {service.title} <span className="heading-accent">in Glasgow</span>
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">{service.summary}</p>
          </Reveal>
          <Reveal as="div" delay={90} className="image-reveal group lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#790B13]/15 bg-[#790B13]/5">
              <img
                src={asset.src}
                alt={imageSlotPrompts.services[service.slug]}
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
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="heading-section">What’s included</h2>
            <ul className="mt-6 space-y-4">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true">&#10003;</span>
                  {item}
                </li>
              ))}
            </ul>
            <A
              href="#/contact"
              className="mt-8 min-h-12 rounded-btn bg-accent px-5 font-semibold text-paper transition-colors hover:bg-[#790B13]/90"
            >
              Ask for a written quote &rarr;
            </A>
          </div>
          <div>
            <h2 className="heading-section">Common questions</h2>
            <div className="mt-6 space-y-6">
              {service.faq.map((item) => (
                <article key={item.q}>
                  <h3 className="font-semibold">{item.q}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{item.a}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <Section tone="surface" eyebrow="Related services" heading="More ways we can help">
        <div className="grid gap-5 sm:grid-cols-3">
          {related.map((item) => (
            <LinkCard
              key={item.slug}
              href={`#/services/${item.slug}`}
              title={item.title}
              text={item.summary}
            />
          ))}
        </div>
      </Section>
    </>
  )
}

export default ServiceDetailPage
