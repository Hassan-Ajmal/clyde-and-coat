import Section from '../components/ui/Section.jsx'
import ImageSlot from '../components/ImageSlot.jsx'
import { services, imageSlotPrompts } from '../content.js'
import { A, Breadcrumb, LinkCard, NotFound } from './pageUtils.jsx'

export function AreaDetailPage({ area }) {
  if (!area) return <NotFound />
  const prompt = imageSlotPrompts.area(area.name)

  return <>
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Breadcrumb><A href="#/">Home</A> / <A href="#/areas">Areas</A> / {area.name}</Breadcrumb>
          <p className="eyebrow mb-4">Service area</p>
          <h1 className="heading-section font-semibold">Painting and decorating in <span className="heading-accent">{area.name}</span></h1>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">{area.summary}</p>
        </div>
        <div className="lg:col-span-6"><ImageSlot id={`area-${area.slug}`} targetPath={`src/assets/images/area-${area.slug}.jpg`} aspect="4:3" prompt={prompt} /></div>
      </div>
    </Section>
    <Section eyebrow="Available locally" heading={`Services in ${area.name}`}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.items.map(item => <LinkCard key={item.slug} href={`#/services/${item.slug}`} title={item.title} text={item.summary} />)}</div>
      <A href="#/contact" className="mt-9 rounded-btn bg-accent px-5 font-semibold text-paper">Request a quote &rarr;</A>
    </Section>
  </>
}

export default AreaDetailPage
