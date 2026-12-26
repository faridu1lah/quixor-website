import { CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '@/components/section'
import { RingShape, DottedGrid } from '@/components/decor'
import { whyPoints } from '@/lib/site'

export function WhySection() {
  return (
    <section className="relative overflow-hidden bg-secondary px-4 py-16 sm:px-6 sm:py-24" id="waarom">
      <RingShape className="absolute -right-20 top-10 size-64 text-primary/5" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Waarom Quixor"
              title="Een partner die met u meedenkt en meegroeit"
              description="Wij zijn geen anonieme softwarefabriek. Wij investeren in uw succes en denken vanuit resultaat, niet vanuit uurtjes."
            />
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <DottedGrid className="size-12 shrink-0 text-gold" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">100% Nederlands.</span> Korte lijnen, persoonlijk contact en een team dat uw taal spreekt.
              </p>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {whyPoints.map((point) => (
              <li
                key={point.title}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6"
              >
                <CheckCircle2 className="size-7 text-gold" />
                <h3 className="text-base font-semibold text-foreground">{point.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{point.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
