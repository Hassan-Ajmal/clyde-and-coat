import { services } from '../content.js'
import Section from '../components/ui/Section.jsx'
import Card from '../components/ui/Card.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Services() {
  return (
    <Section id={services.id} eyebrow={services.eyebrow} heading={services.heading} sub={services.sub}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((item) => (
          <Card key={item.title} className="flex flex-col">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-btn bg-accent-soft text-accent">
              <Icon name={item.icon} />
            </div>
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.text}</p>
            <p className="mt-5 text-sm font-semibold text-accent">{item.price}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
