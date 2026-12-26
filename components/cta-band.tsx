import { ArrowRight, Phone } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { RingShape, DottedGrid } from '@/components/decor'
import { contact } from '@/lib/site'

export function CtaBand({
  title = 'Klaar om online te groeien?',
  description = 'Plan een gratis en vrijblijvend adviesgesprek. We denken graag met u mee over de beste aanpak voor uw bedrijf.',
}: {
  title?: string
  description?: string
}) {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:px-12 sm:py-20">
          <RingShape className="absolute -left-16 -top-16 size-56 text-gold/20" />
          <DottedGrid className="absolute right-8 top-8 size-28 text-primary-foreground/15" />
          <RingShape className="absolute -bottom-20 -right-12 size-64 text-primary-foreground/10" />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <h2 className="text-balance text-3xl font-bold text-primary-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="text-pretty text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              {description}
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="gold" size="lg">
                Gratis adviesgesprek
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href={contact.phoneHref} variant="outlineLight" size="lg">
                <Phone />
                {contact.phone}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
