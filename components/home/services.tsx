import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/section'
import { ButtonLink } from '@/components/button-link'
import { services } from '@/lib/site'

export function ServicesSection() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24" id="diensten">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Onze diensten"
            title="Alles voor uw online succes onder één dak"
            description="Van een eerste website tot complexe maatwerksoftware. Wij leveren de volledige digitale toolkit die uw bedrijf nodig heeft om te groeien."
          />
          <ButtonLink href="/diensten" variant="outline" className="shrink-0">
            Alle diensten
            <ArrowRight />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.slug}
                href={`/diensten#${service.slug}`}
                className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-primary/5"
              >
                <span className="flex size-13 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-gold group-hover:text-gold-foreground">
                  <Icon className="size-6" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.short}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
                  Meer weten
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
