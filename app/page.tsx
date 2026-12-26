import { Hero } from '@/components/home/hero'
import { StatsBar } from '@/components/home/stats-bar'
import { ServicesSection } from '@/components/home/services'
import { WhySection } from '@/components/home/why'
import { ProcessSection } from '@/components/home/process'
import { ProjectsSection } from '@/components/home/projects'
import { AboutSection } from '@/components/home/about'
import { Testimonials } from '@/components/home/testimonials'
import { CtaBand } from '@/components/cta-band'

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesSection />
      <WhySection />
      <ProcessSection />
      <ProjectsSection />
      <AboutSection />
      <Testimonials />
      <CtaBand />
    </>
  )
}
