import { GraduationCap, Music, Bike } from "lucide-react"

interface Education {
  period: string
  degree: string
  school: string
  location: string
}

const education: Education[] = [
  {
    period: "2021 — 2020",
    degree: "Bachelor of Science in Computer Science",
    school: "Wesleyan University - Philippines",
    location: "Aurora Campus",
  },
]

const hobbies = [
  { name: "Skateboarding", icon: <Bike className="h-5 w-5" /> },
  { name: "Playing Guitar", icon: <Music className="h-5 w-5" /> },
  { name: "Singing", icon: <Music className="h-5 w-5" /> },
]

export function EducationSection() {
  return (
    <section
      id="education"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Education"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          Education
        </h2>
      </div>
      <div className="space-y-8">
        {education.map((edu, index) => (
          <div
            key={index}
            className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4"
          >
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-secondary/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
            <header
              className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2"
              aria-label={edu.period}
            >
              {edu.period}
            </header>
            <div className="z-10 sm:col-span-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium leading-snug text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {edu.school}
                  </p>
                  <p className="text-sm text-muted-foreground">{edu.location}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <div className="mt-12 border-t border-border/50 pt-8">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-foreground">
            Hobbies & Interests
          </h3>
          <div className="flex flex-wrap gap-3">
            {hobbies.map((hobby, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-full border border-border/50 bg-card/50 px-4 py-2 transition-all hover:border-primary/50 hover:bg-secondary/50"
              >
                <span className="text-primary">{hobby.icon}</span>
                <span className="text-sm font-medium text-foreground">
                  {hobby.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
