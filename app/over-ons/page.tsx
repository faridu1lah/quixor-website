import type { Metadata } from 'next'
import Image from 'next/image'
import { Check, Sparkles } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Section, SectionHeading } from '@/components/section'
import { CtaBand } from '@/components/cta-band'
import { stats, whyPoints } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Over ons',
  description:
    'Quixor is een Nederlands digitaal bureau dat websites, webshops en maatwerksoftware bouwt voor ondernemers die willen groeien. Leer ons kennen.',
}

const values = [
  {
    title: 'Kwaliteit boven kwantiteit',
    description:
      'We nemen liever minder projecten aan en leveren uitmuntend werk, dan dat we snelheid boven zorgvuldigheid stellen.',
  },
  {
    title: 'Eerlijk advies',
    description:
      'We adviseren wat écht werkt voor uw situatie, ook als dat betekent dat een goedkopere oplossing beter past.',
  },
  {
    title: 'Langdurige samenwerking',
    description:
      'De meeste klanten blijven jarenlang bij ons. Wij denken mee op lange termijn, niet alleen tot de oplevering.',
  },
  {
    title: 'Nuchter en betrokken',
    description:
      'Geen dure woorden of loze beloftes. Wel heldere taal, korte lijnen en echte betrokkenheid bij uw succes.',
  },
]

export default function OverOnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Over Quixor"
        title="Uw digitale partner uit Nederland"
        description="Quixor helpt ondernemers en organisaties groeien met slimme, mooie en meetbare digitale oplossingen. Persoonlijk, betrokken en altijd gericht op resultaat."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div
              className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-gold/20"
              aria-hidden
            />
            <Image
              src="/images/about-team.png"
              alt="Het team van Quixor werkt samen aan een webdesign"
              width={720}
              height={560}
              className="relative rounded-2xl border border-border object-cover shadow-lg"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4 text-gold" />
              Ons verhaal
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-primary text-balance sm:text-4xl">
              Gebouwd op vakmanschap en betrokkenheid
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Quixor ontstond uit een simpele frustratie: te veel ondernemers betalen te veel voor
                websites die niet presteren. Wij wilden het anders doen. Eerlijk, transparant en met
                de focus op wat echt telt: groei voor uw bedrijf.
              </p>
              <p>
                Inmiddels hebben we meer dan honderd projecten opgeleverd voor uiteenlopende
                ondernemers, van lokale ambachten tot snelgroeiende bedrijven. Elk project pakken we
                aan met dezelfde toewijding, of het nu om een compacte website of complexe maatwerk
                software gaat.
              </p>
              <p>
                We zijn een hecht team van ontwerpers en developers, allemaal gevestigd in
                Nederland. Korte lijnen, een vast aanspreekpunt en oprechte betrokkenheid bij uw
                succes.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-secondary">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-6 text-center"
            >
              <div className="font-display text-4xl font-bold text-primary">{stat.value}</div>
              <div className="mt-2 text-sm text-muted-foreground text-pretty">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Onze waarden"
          title="Waar wij voor staan"
          description="Vier uitgangspunten die bepalen hoe wij werken en samenwerken met onze klanten."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.title}
              className="flex gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-foreground">
                <Check className="h-5 w-5 text-gold" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-primary">{value.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-primary text-primary-foreground">
        <SectionHeading
          eyebrow="Waarom Quixor"
          title="Wat ons anders maakt"
          description="De redenen waarom ondernemers voor ons kiezen en blijven."
          light
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {whyPoints.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6"
            >
              <h3 className="font-display text-lg font-semibold text-primary-foreground">
                {point.title}
              </h3>
              <p className="mt-2 leading-relaxed text-primary-foreground/70">{point.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
