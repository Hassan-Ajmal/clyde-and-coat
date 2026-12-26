import { hero } from '../content.js'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Hero() {
  return (
    <section id="top" className="py-20 sm:py-28">
      <Container>
        <div className={`grid items-center gap-12 ${hero.image ? 'lg:grid-cols-2' : 'max-w-3xl'}`}>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-wide text-accent uppercase">{hero.eyebrow}</p>
            <h1 className="font-display text-4xl leading-[1.1] font-semibold text-balance sm:text-5xl lg:text-6xl">
              {hero.heading}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <Icon name="ArrowRight" className="h-4 w-4" />
              </Button>
              <Button href={hero.secondaryCta.href} variant="secondary">
                {hero.secondaryCta.label}
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              {hero.points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm font-medium">
                  <Icon name="Check" className="h-4 w-4 text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {hero.image && (
            <img
              src={hero.image}
              alt={hero.imageAlt}
              className="aspect-[4/3] w-full rounded-card border border-line object-cover"
            />
          )}
        </div>
      </Container>
    </section>
  )
}
