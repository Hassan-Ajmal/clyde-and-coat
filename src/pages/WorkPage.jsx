import Section from '../components/ui/Section.jsx'
import { imageSlotPrompts, recentWork } from '../content.js'
import Reveal from '../components/Reveal.jsx'
import work01 from '../assets/images/work-01.jpg'
import work02 from '../assets/images/work-02.jpg'
import work03 from '../assets/images/work-03.jpg'
import work04 from '../assets/images/work-04.jpg'
import plasteringSkimming from '../assets/images/plastering-skimming.jpg'
import work06 from '../assets/images/work-06.jpg'

const workImages = {
  '01': work01,
  '02': work02,
  '03': work03,
  '04': work04,
  '05': plasteringSkimming,
  '06': work06,
}

export function WorkPage() {
  return (
    <Section
      headingAs="h1"
      eyebrow="Recent work"
      heading={<>Rooms and spaces across <span className="heading-accent">Glasgow</span></>}
      sub="A selection of decorating examples and project details."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recentWork.items.map((item, index) => {
          const id = item.title.toLowerCase().replaceAll(' & ', '-').replaceAll(' ', '-')
          const alt = imageSlotPrompts.work[id] || item.imageAlt
          return (
            <Reveal as="article" key={item.number} delay={index * 70} className="editorial-card-lift group">
              <div className="image-reveal relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-[#1B221F]/15 bg-[#FAF7F2]">
                <img
                  src={workImages[item.number]}
                  alt={alt}
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold">{item.title}</h2>
              <p className="text-sm text-muted">{item.area}</p>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

export default WorkPage
