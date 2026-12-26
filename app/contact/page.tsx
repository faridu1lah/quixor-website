import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/section'
import { ContactForm } from '@/components/contact-form'
import { contact } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Neem contact op met Quixor voor een vrijblijvend gesprek over uw website, webshop of maatwerksoftware. We reageren binnen één werkdag.',
}

const details = [
  { icon: Mail, label: 'E-mail', value: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, label: 'Telefoon', value: contact.phone, href: contact.phoneHref },
  { icon: MapPin, label: 'Adres', value: contact.address },
  { icon: Clock, label: 'Openingstijden', value: contact.hours },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Laten we uw plannen bespreken"
        description="Heeft u een idee, vraag of concreet project? Laat het ons weten. We denken graag vrijblijvend met u mee en reageren binnen één werkdag."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-bold text-primary">Direct contact</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Liever direct schakelen? U bereikt ons via onderstaande gegevens. We staan u graag te
              woord.
            </p>

            <ul className="mt-8 space-y-5">
              {details.map((item) => {
                const Icon = item.icon
                const content = (
                  <>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary">
                      <Icon className="h-5 w-5 text-gold" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">{item.label}</div>
                      <div className="font-medium text-primary">{item.value}</div>
                    </div>
                  </>
                )
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="flex items-center gap-4 transition-opacity hover:opacity-80"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">{content}</div>
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="mt-8 rounded-2xl border border-border bg-secondary p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {contact.kvk} &middot; Alle projecten worden in Nederland ontworpen en gebouwd.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  )
}
