import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/section'
import { ButtonLink } from '@/components/button-link'
import { DottedGrid } from '@/components/decor'

export function AboutSection() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24" id="over-ons">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 lg:order-1">
          <DottedGrid className="absolute -left-6 -top-6 -z-0 size-28 text-gold" />
          <div className="relative overflow-hidden rounded-2xl border border-border shadow-xl shadow-primary/5">
            <Image
              src="/images/about-team.png"
              alt="Het team van Quixor aan het werk op kantoor"
              width={800}
              height={640}
              className="h-auto w-full"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-primary p-5 text-primary-foreground shadow-xl sm:block">
            <p className="font-display text-3xl font-bold text-gold">8 jaar</p>
            <p className="text-xs text-primary-foreground/70">ervaring in digitaal</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Over Quixor"
            title="Een bevlogen team met hart voor uw bedrijf"
            description="Quixor is opgericht met één missie: het Nederlandse mkb toegang geven tot digitale oplossingen van topkwaliteit. Wij combineren strak design met sterke techniek en denken altijd vanuit uw doelen."
          />
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Of u nu een lokale onderneming bent of ambitieuze plannen heeft om te
            schalen: wij bouwen mee aan uw groei. Persoonlijk, betrouwbaar en met
            oog voor detail.
          </p>
          <ButtonLink href="/over-ons" variant="navy" size="lg" className="mt-8">
            Leer ons kennen
            <ArrowRight />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
