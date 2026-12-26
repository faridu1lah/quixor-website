import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { Eyebrow } from '@/components/section'
import { RingShape, DottedGrid } from '@/components/decor'

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow: string
  title: string
  description: string
  breadcrumb: string
}) {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-[0.06]" aria-hidden="true" />
      <RingShape className="absolute -right-16 -top-20 size-72 text-gold/20" />
      <RingShape className="absolute -bottom-32 -left-16 size-80 text-primary-foreground/5" />
      <DottedGrid className="absolute right-1/4 top-10 hidden size-24 text-primary-foreground/10 lg:block" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <nav aria-label="Kruimelpad" className="mb-6 flex items-center gap-1.5 text-sm text-primary-foreground/60">
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <ChevronRight className="size-4" />
          <span className="text-primary-foreground/90">{breadcrumb}</span>
        </nav>

        <div className="flex max-w-3xl flex-col gap-5">
          <Eyebrow variant="light">{eyebrow}</Eyebrow>
          <h1 className="text-balance text-4xl font-bold leading-[1.1] text-primary-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-primary-foreground/75">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
