import Image from 'next/image'
import { ArrowRight, Check, Star } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { Eyebrow } from '@/components/section'
import { RingShape, DottedGrid } from '@/components/decor'

const usps = ['Websites', 'Webshops', 'Maatwerksoftware', 'SEO']

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <RingShape className="absolute -left-24 top-32 hidden size-72 text-primary/5 lg:block" />
      <DottedGrid className="absolute bottom-16 right-1/2 hidden size-28 text-primary/10 lg:block" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow>Digital agency uit Nederland</Eyebrow>
          <h1 className="text-balance text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
            Wij bouwen digitale groei voor het{' '}
            <span className="relative whitespace-nowrap text-primary">
              mkb
              <span
                className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-gold/50"
                aria-hidden="true"
              />
            </span>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Professionele websites, webshops, maatwerksoftware en dashboards die
            écht resultaat opleveren. Eén betrouwbare partner voor uw complete
            online aanwezigheid.
          </p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {usps.map((u) => (
              <li key={u} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <span className="flex size-5 items-center justify-center rounded-full bg-gold/25 text-primary">
                  <Check className="size-3.5" />
                </span>
                {u}
              </li>
            ))}
          </ul>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="gold" size="lg">
              Start uw project
              <ArrowRight />
            </ButtonLink>
            <ButtonLink href="/projecten" variant="outline" size="lg">
              Bekijk ons werk
            </ButtonLink>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">9,4/10</span> gemiddeld · 120+ projecten opgeleverd
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gold/20 blur-2xl" aria-hidden="true" />
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10">
            <Image
              src="/images/hero-dashboard.png"
              alt="Voorbeeld van een modern dashboard en website gebouwd door Quixor"
              width={900}
              height={720}
              priority
              className="h-auto w-full"
            />
          </div>

          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card p-4 shadow-xl sm:block">
            <p className="text-2xl font-bold text-primary">+68%</p>
            <p className="text-xs text-muted-foreground">meer online omzet</p>
          </div>
        </div>
      </div>
    </section>
  )
}
