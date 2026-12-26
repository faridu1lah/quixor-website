'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { submitContact, type ContactState } from '@/app/contact/actions'
import { services } from '@/lib/site'
import { cn } from '@/lib/utils'

const initialState: ContactState = { status: 'idle', message: '' }

const inputClasses =
  'w-full rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold focus:ring-2 focus:ring-gold/30'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? 'Bezig met verzenden…' : 'Aanvraag versturen'}
      {!pending && <ArrowRight className="h-4 w-4" />}
    </button>
  )
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState)

  if (state.status === 'success') {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/15">
          <CheckCircle2 className="h-7 w-7 text-gold" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-primary">Aanvraag verzonden</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground text-pretty">
          {state.message}
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} className="rounded-2xl border border-border bg-card p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-primary">
            Naam <span className="text-gold">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Uw naam"
            className={cn(inputClasses, state.errors?.name && 'border-destructive focus:border-destructive focus:ring-destructive/20')}
          />
          {state.errors?.name && <p className="mt-1.5 text-sm text-destructive">{state.errors.name}</p>}
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-primary">
            E-mailadres <span className="text-gold">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="naam@bedrijf.nl"
            className={cn(inputClasses, state.errors?.email && 'border-destructive focus:border-destructive focus:ring-destructive/20')}
          />
          {state.errors?.email && <p className="mt-1.5 text-sm text-destructive">{state.errors.email}</p>}
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-primary">
            Telefoonnummer
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="06 12 34 56 78"
            className={inputClasses}
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-primary">
            Bedrijfsnaam
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Uw bedrijf"
            className={inputClasses}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-primary">
            Waar bent u in geïnteresseerd?
          </label>
          <select id="service" name="service" defaultValue="" className={inputClasses}>
            <option value="" disabled>
              Kies een dienst
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Anders / weet ik nog niet">Anders / weet ik nog niet</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-primary">
            Uw bericht <span className="text-gold">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Vertel ons kort over uw project of vraag…"
            className={cn(inputClasses, 'resize-y', state.errors?.message && 'border-destructive focus:border-destructive focus:ring-destructive/20')}
          />
          {state.errors?.message && (
            <p className="mt-1.5 text-sm text-destructive">{state.errors.message}</p>
          )}
        </div>
      </div>

      {state.status === 'error' && !state.errors && (
        <p className="mt-4 text-sm text-destructive">{state.message}</p>
      )}

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton />
        <p className="text-xs text-muted-foreground">
          We reageren doorgaans binnen één werkdag.
        </p>
      </div>
    </form>
  )
}
