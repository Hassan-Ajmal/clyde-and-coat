import { pricing } from '../content.js'
import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Pricing() {
  return (
    <Section id={pricing.id} eyebrow={pricing.eyebrow} heading={pricing.heading} sub={pricing.sub} tone="surface">
      <div className="grid items-stretch gap-5 lg:grid-cols-3">
        {pricing.plans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-card border p-7 ${
              plan.featured ? 'border-accent bg-accent-soft/50' : 'border-line bg-surface'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{plan.name}</h3>
              {plan.featured && (
                <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-muted">{plan.blurb}</p>
            <p className="mt-6">
              <span className="font-display text-4xl font-semibold">{plan.price}</span>{' '}
              <span className="text-sm text-muted">{plan.unit}</span>
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-sm">
                  <Icon name="Check" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button href="#contact" variant={plan.featured ? 'primary' : 'secondary'} className="mt-8 w-full">
              {plan.cta}
            </Button>
          </div>
        ))}
      </div>
    </Section>
  )
}
