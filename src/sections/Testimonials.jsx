import { testimonials } from '../content.js'
import Section from '../components/ui/Section.jsx'
import Card from '../components/ui/Card.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Testimonials() {
  return (
    <Section id={testimonials.id} eyebrow={testimonials.eyebrow} heading={testimonials.heading}>
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.items.map((item) => (
          <Card key={item.name} className="flex flex-col">
            <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} name="Star" className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 leading-relaxed">“{item.quote}”</blockquote>
            <footer className="mt-6">
              <p className="text-sm font-semibold">{item.name}</p>
              <p className="text-sm text-muted">{item.detail}</p>
            </footer>
          </Card>
        ))}
      </div>
    </Section>
  )
}
