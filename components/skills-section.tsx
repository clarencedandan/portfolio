import { 
  MessageSquare, 
  Lightbulb, 
  Clock, 
  Mail, 
  PenTool, 
  Monitor, 
  Sparkles, 
  Palette, 
  Video, 
  FileSpreadsheet,
  Brain
} from "lucide-react"

interface Skill {
  name: string
  icon: React.ReactNode
}

const skills: Skill[] = [
  { name: "Communication (English - Tagalog)", icon: <MessageSquare className="h-5 w-5" /> },
  { name: "Problem-solving", icon: <Lightbulb className="h-5 w-5" /> },
  { name: "Adaptability", icon: <Brain className="h-5 w-5" /> },
  { name: "Time Management & Organization", icon: <Clock className="h-5 w-5" /> },
  { name: "Email Management", icon: <Mail className="h-5 w-5" /> },
  { name: "Writing and Typing", icon: <PenTool className="h-5 w-5" /> },
  { name: "Basic IT Knowledge", icon: <Monitor className="h-5 w-5" /> },
  { name: "AI-powered Tool Proficiency", icon: <Sparkles className="h-5 w-5" /> },
  { name: "Graphic Design", icon: <Palette className="h-5 w-5" /> },
  { name: "Video Editing", icon: <Video className="h-5 w-5" /> },
  { name: "Digital Literacy (Microsoft 365 - Google Workspace)", icon: <FileSpreadsheet className="h-5 w-5" /> },
  { name: "Creativity", icon: <Lightbulb className="h-5 w-5" /> },
]

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Skills"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          Skills
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="group flex items-center gap-3 rounded-lg border border-border/50 bg-card/50 p-4 transition-all hover:border-primary/50 hover:bg-secondary/50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
              {skill.icon}
            </div>
            <span className="text-sm font-medium text-foreground">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
