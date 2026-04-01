import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { SkillsSection } from "@/components/skills-section"
import { EducationSection } from "@/components/education-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="relative">
      {/* Background gradient effect */}
      <div className="pointer-events-none fixed inset-0 z-30 transition duration-300 lg:absolute" />
      
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Hero />
          
          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            <AboutSection />
            <ExperienceSection />
            <SkillsSection />
            <EducationSection />
            <Footer />
          </main>
        </div>
      </div>
    </div>
  )
}
