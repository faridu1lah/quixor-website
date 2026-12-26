import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { services } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Diensten',
  description:
    'Websites, webshops, maatwerksoftware, webapplicaties, hosting en SEO. Ontdek hoe Quixor uw bedrijf online laat groeien.',
}

export default function DienstenPage() {
  return (
    <>
      <PageHero
        breadcrumb="Diensten"
        eyebrow="Onze diensten"
        title="Digitale oplossingen die uw bedrijf vooruit helpen"
        description="Van een converterende website tot slimme maatwerksoftware. Wij leveren alles wat u nodig heeft om online te groeien, met één vast aanspreekpunt."
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-8">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <section
                key={service.slug}
                id={service.slug}
                className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-card"
              >
                <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-4">
                      <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                        <Icon className="size-7" />
                      </span>
                      <span className="font-display text-sm font-semibold text-muted-foreground">
                        0{i + 1}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>

                  <ul className="grid gap-3 rounded-2xl bg-secondary p-6">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm font-medium text-foreground"
                      >
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold text-gold-foreground">
                          <Check className="size-3.5" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )
          })}
        </div>
      </div>

      <CtaBand
        title="Niet zeker welke dienst bij u past?"
        description="Geen probleem. In een gratis adviesgesprek denken we met u mee en geven we eerlijk advies over de beste aanpak."
      />
    </>
  )
}
