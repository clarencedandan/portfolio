interface Experience {
  period: string
  title: string
  company: string
  description: string[]
  skills: string[]
}

const experiences: Experience[] = [
  {
    period: "2025 — 2026",
    title: "Legal Assistant",
    company: "Legal Office",
    description: [
      "Maintained strict confidentiality, protecting sensitive client information as required by legal ethics and regulations.",
      "Managed high-volume workload while maintaining strict attention to detail on every task.",
      "Enhanced office productivity by implementing efficient document management systems for easy retrieval and storage.",
      "Handled office scheduling and made notes of deadlines, motions, and other important dates.",
      "Prepared various exhibits for attorneys for public meetings, zoning commission meetings, and legal resolutions.",
    ],
    skills: ["Document Management", "Scheduling", "Confidentiality", "Legal Research"],
  },
]

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Work experience"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          Experience
        </h2>
      </div>
      <div>
        <ol className="group/list">
          {experiences.map((exp, index) => (
            <li key={index} className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-secondary/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                <header
                  className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2"
                  aria-label={exp.period}
                >
                  {exp.period}
                </header>
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-foreground">
                    <div className="text-base font-medium leading-tight text-foreground">
                      {exp.title} · {exp.company}
                    </div>
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm leading-normal text-muted-foreground">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-4 flex flex-wrap" aria-label="Skills used">
                    {exp.skills.map((skill) => (
                      <li key={skill} className="mr-1.5 mt-2">
                        <div className="flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium leading-5 text-primary">
                          {skill}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
