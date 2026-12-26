import Image from 'next/image'
import { TrendingUp } from 'lucide-react'
import type { Project } from '@/lib/site'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={project.image || '/placeholder.svg'}
          alt={`Project ${project.title} — ${project.category} door Quixor`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-auto flex items-center gap-2 pt-2 text-sm font-semibold text-primary">
          <span className="flex size-6 items-center justify-center rounded-full bg-gold/25 text-primary">
            <TrendingUp className="size-3.5" />
          </span>
          {project.result}
        </div>
      </div>
    </article>
  )
}
