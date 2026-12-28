import Section from '../components/ui/Section.jsx'
import { services, imageSlotPrompts } from '../content.js'
import { A, Breadcrumb, LinkCard, NotFound } from './pageUtils.jsx'
import Reveal from '../components/Reveal.jsx'
import areaWestEnd from '../assets/images/area-west-end.jpg'
import areaDennistoun from '../assets/images/area-dennistoun.jpg'
import areaShawlands from '../assets/images/area-shawlands.jpg'
import areaHyndland from '../assets/images/area-hyndland.jpg'
import areaPartick from '../assets/images/area-partick.jpg'
import areaBearsden from '../assets/images/area-bearsden.jpg'
import areaMilngavie from '../assets/images/area-milngavie.jpg'
import areaNewtonMearns from '../assets/images/area-newton-mearns.jpg'
import areaBishopbriggs from '../assets/images/area-bishopbriggs.jpg'
import areaPaisley from '../assets/images/area-paisley.jpg'

const areaImages = {
  'west-end': areaWestEnd,
  dennistoun: areaDennistoun,
  shawlands: areaShawlands,
  hyndland: areaHyndland,
  partick: areaPartick,
  bearsden: areaBearsden,
  milngavie: areaMilngavie,
  'newton-mearns': areaNewtonMearns,
  bishopbriggs: areaBishopbriggs,
  paisley: areaPaisley,
}

export function AreaDetailPage({ area }) {
  if (!area) return <NotFound />
  const alt = imageSlotPrompts.area(area.name)
  const imageSrc = areaImages[area.slug]

  return (
    <>
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal as="div" className="lg:col-span-6">
            <Breadcrumb>
              <A href="#/">Home</A> / <A href="#/areas">Areas</A> / {area.name}
            </Breadcrumb>
            <p className="eyebrow mb-4">Service area</p>
            <h1 className="heading-section font-semibold">
              Painting and decorating in <span className="heading-accent">{area.name}</span>
            </h1>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">{area.summary}</p>
          </Reveal>
          <Reveal as="div" delay={90} className="image-reveal group lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#1B221F]/15 bg-[#FAF7F2]">
              <img
                src={imageSrc}
                alt={alt}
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
      <Section eyebrow="Available locally" heading={`Services in ${area.name}`} className="pt-24 md:pt-28 lg:pt-32">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, index) => (
            <Reveal key={item.slug} delay={index * 65}>
              <LinkCard href={`#/services/${item.slug}`} title={item.title} text={item.summary} />
            </Reveal>
          ))}
        </div>
        <A
          href="#/contact"
          className="mt-9 min-h-12 rounded-btn bg-accent px-5 font-semibold text-paper transition-colors hover:bg-[#4C5F55]"
        >
          Request a quote &rarr;
        </A>
      </Section>
    </>
  )
}

export default AreaDetailPage
