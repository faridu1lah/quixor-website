import type { Metadata } from 'next'
import { MessageSquare, PenTool, Rocket, Wrench } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { SectionHeading } from '@/components/section'
import { processSteps } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Werkwijze',
  description:
    'Ontdek de beproefde werkwijze van Quixor: van kennismaking en ontwerp tot ontwikkeling, lancering en doorlopende groei.',
}

const stepIcons = [MessageSquare, PenTool, Wrench, Rocket]

const faqs = [
  {
    q: 'Hoe lang duurt een gemiddeld project?',
    a: 'Een professionele website leveren we doorgaans binnen 3 tot 6 weken op. Webshops en maatwerksoftware duren langer, afhankelijk van de complexiteit. Tijdens de kennismaking geven we een realistische planning.',
  },
  {
    q: 'Wat kost een website of webshop?',
    a: 'Elk project is maatwerk, dus we werken met heldere offertes op basis van uw wensen. U weet vooraf precies waar u aan toe bent, zonder verrassingen achteraf.',
  },
  {
    q: 'Kan ik zelf de website beheren?',
    a: 'Zeker. We bouwen gebruiksvriendelijke beheeromgevingen zodat u zelf teksten, afbeeldingen en producten kunt aanpassen. Liever uit handen geven? Dan regelen wij het onderhoud voor u.',
  },
  {
    q: 'Wat gebeurt er na de lancering?',
    a: 'We laten u niet in de steek. Met hosting, onderhoud, monitoring en SEO blijven we uw website of applicatie verbeteren zodat de resultaten blijven groeien.',
  },
]

export default function WerkwijzePage() {
  return (
    <>
      <PageHero
        breadcrumb="Werkwijze"
        eyebrow="Onze werkwijze"
        title="Duidelijk proces, voorspelbaar resultaat"
        description="Wij geloven in transparantie en korte lijnen. Deze vier stappen zorgen ervoor dat u altijd weet waar u aan toe bent en trots bent op het eindresultaat."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6">
          {processSteps.map((step, i) => {
            const Icon = stepIcons[i]
            return (
              <div
                key={step.number}
                className="grid gap-6 rounded-3xl border border-border bg-card p-7 sm:grid-cols-[auto_1fr] sm:p-9"
              >
                <div className="flex items-start gap-5">
                  <span className="font-display text-5xl font-bold text-secondary-foreground/15">
                    {step.number}
                  </span>
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-gold text-gold-foreground">
                    <Icon className="size-7" />
                  </span>
                </div>
                <div className="flex flex-col justify-center gap-2">
                  <h2 className="text-xl font-semibold text-foreground">{step.title}</h2>
                  <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-secondary px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Veelgestelde vragen"
            title="Antwoord op uw belangrijkste vragen"
            align="center"
            className="mx-auto items-center"
          />
          <div className="mt-10 flex flex-col gap-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-border bg-card p-6 [&_summary]:cursor-pointer"
              >
                <summary className="flex items-center justify-between gap-4 text-base font-semibold text-foreground marker:content-none">
                  {faq.q}
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
