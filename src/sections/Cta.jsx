import { business, cta } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Cta() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="rounded-card bg-ink px-7 py-12 text-center sm:px-12 sm:py-16">
          <h2 className="font-display text-3xl font-semibold text-balance text-white sm:text-4xl">{cta.heading}</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/70">{cta.text}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href={cta.button.href}>{cta.button.label}</Button>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-btn border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60"
            >
              <Icon name="Phone" className="h-4 w-4" />
              {business.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
