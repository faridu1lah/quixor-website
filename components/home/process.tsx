import { SectionHeading } from '@/components/section'
import { processSteps } from '@/lib/site'

export function ProcessSection() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24" id="werkwijze">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Onze werkwijze"
          title="Van idee naar resultaat in vier heldere stappen"
          description="Een beproefd proces dat zorgt voor duidelijkheid, snelheid en een eindresultaat waar u trots op bent."
          align="center"
          className="mx-auto items-center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <div key={step.number} className="relative flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-primary font-display text-lg font-bold text-primary-foreground">
                  {step.number}
                </span>
                {i < processSteps.length - 1 && (
                  <span
                    className="hidden h-px flex-1 bg-border lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
