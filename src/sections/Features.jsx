import { features } from '../content.js'
import Section from '../components/ui/Section.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Features() {
  return (
    <Section id={features.id} eyebrow={features.eyebrow} heading={features.heading} tone="surface">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {features.items.map((item) => (
          <div key={item.title}>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-btn bg-accent-soft text-accent">
              <Icon name={item.icon} />
            </div>
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
