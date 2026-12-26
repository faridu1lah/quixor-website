import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { ProjectCard } from '@/components/project-card'
import { projects, stats } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Projecten',
  description:
    'Bekijk een selectie van websites, webshops, dashboards en webapplicaties die Quixor voor Nederlandse ondernemers heeft gebouwd.',
}

export default function ProjectenPage() {
  return (
    <>
      <PageHero
        breadcrumb="Projecten"
        eyebrow="Ons werk"
        title="Projecten die het verschil maken"
        description="Van ambachtelijke bakkers tot advocatenkantoren en groeiende scale-ups. Ontdek hoe wij Nederlandse bedrijven online laten groeien."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl border border-border bg-secondary p-8 sm:p-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1 text-center">
              <p className="font-display text-3xl font-bold text-primary sm:text-4xl">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Wordt uw project de volgende?"
        description="Vertel ons over uw idee of uitdaging. We denken graag met u mee en laten zien wat er mogelijk is."
      />
    </>
  )
}
