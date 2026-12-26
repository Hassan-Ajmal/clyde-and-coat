import { business, cta } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Cta() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="rounded-card bg-deep px-7 py-12 text-center sm:px-12 sm:py-16">
          <h2 className="font-display text-3xl font-semibold text-balance text-paper sm:text-4xl">{cta.heading}</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-paper/78">{cta.text}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={cta.button.href}
              className="inline-flex items-center justify-center gap-2 rounded-btn bg-paper px-5 py-3 text-sm font-semibold text-deep transition-colors hover:bg-paper/90"
            >
              {cta.button.label}
            </a>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-btn border border-paper/30 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-paper/65"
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
