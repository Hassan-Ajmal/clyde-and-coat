import Section from '../components/ui/Section.jsx'
import ImageSlot from '../components/ImageSlot.jsx'
import { imageSlotPrompts, recentWork } from '../content.js'

export function WorkPage() {
  return <Section eyebrow="Recent work" heading={<>Rooms and spaces across <span className="heading-accent">Glasgow</span></>} sub="A selection of decorating examples and project details.">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {recentWork.items.map(item => {
        const id = item.title.toLowerCase().replaceAll(' & ', '-').replaceAll(' ', '-')
        const prompt = imageSlotPrompts.work[id]
        return <article key={item.number}>
          <ImageSlot id={`work-${id}`} targetPath={`src/assets/images/work-${id}.jpg`} aspect="4:3" prompt={prompt} />
          <h2 className="mt-4 font-display text-2xl font-semibold">{item.title}</h2>
          <p className="text-sm text-muted">{item.area}</p>
        </article>
      })}
    </div>
  </Section>
}

export default WorkPage
