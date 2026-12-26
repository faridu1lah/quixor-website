import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/section'
import { ButtonLink } from '@/components/button-link'
import { ProjectCard } from '@/components/project-card'
import { projects } from '@/lib/site'

export function ProjectsSection() {
  return (
    <section className="bg-secondary px-4 py-16 sm:px-6 sm:py-24" id="projecten">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Projecten"
            title="Werk waar we trots op zijn"
            description="Een greep uit de websites, webshops en applicaties die we voor Nederlandse ondernemers bouwden."
          />
          <ButtonLink href="/projecten" variant="outline" className="shrink-0">
            Alle projecten
            <ArrowRight />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
