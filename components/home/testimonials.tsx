import { Quote, Star } from 'lucide-react'
import { SectionHeading } from '@/components/section'

const testimonials = [
  {
    quote:
      'Quixor heeft onze verouderde website omgetoverd tot een echte verkoopmachine. De aanvragen zijn verdrievoudigd en het contact is altijd persoonlijk.',
    name: 'Sanne de Vries',
    role: 'Eigenaar, Van der Berg Advocaten',
  },
  {
    quote:
      'Van de eerste kennismaking tot de lancering: alles verliep soepel en professioneel. Onze webshop draait nu op rolletjes en de omzet groeit door.',
    name: 'Mark Jansen',
    role: 'Directeur, Bakkerij De Korenaar',
  },
  {
    quote:
      'Het dashboard dat Quixor bouwde bespaart ons wekelijks uren werk. Eindelijk grip op onze data, precies zoals wij het wilden.',
    name: 'Lisa Bakker',
    role: 'Operations Manager, GreenTech',
  },
]

export function Testimonials() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Klanten aan het woord"
          title="Ondernemers die met Quixor groeien"
          align="center"
          className="mx-auto items-center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-7"
            >
              <div className="flex items-center justify-between">
                <Quote className="size-8 text-gold" />
                <div className="flex text-gold" aria-label="5 van de 5 sterren">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
              </div>
              <blockquote className="text-pretty text-base leading-relaxed text-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t border-border pt-5">
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary font-display text-sm font-bold text-primary">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
