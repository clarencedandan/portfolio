export function AboutSection() {
  return (
    <section
      id="about"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="About me"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          About
        </h2>
      </div>
      <div className="space-y-4 text-muted-foreground">
        <p className="leading-relaxed">
          As a highly motivated and detail-oriented{" "}
          <span className="font-medium text-foreground">Virtual Assistant</span>, I
          bring a unique blend of administrative precision and legal-grade
          organization to every project. Having recently graduated with a{" "}
          <span className="font-medium text-foreground">
            Bachelor of Science in Computer Science
          </span>{" "}
          from Wesleyan University - Philippines, Aurora Campus, and with experience
          as a <span className="font-medium text-foreground">Legal Assistant</span>,
          I have mastered the art of managing complex schedules, prioritizing urgent
          tasks, and maintaining flawless digital filing systems.
        </p>
        <p className="leading-relaxed">
          My background in a fast-paced legal environment has instilled in me a
          {" \"first-time right\""} mentality, ensuring that every document and
          communication I handle is professional and accurate. I excel at
          maintaining strict confidentiality while managing high-volume workloads
          with attention to detail on every task.
        </p>
        <p className="leading-relaxed">
          I have enhanced office productivity by implementing efficient document
          management systems for easy retrieval and storage, handled office
          scheduling, and prepared various exhibits for attorneys for public
          meetings, zoning commission meetings, and legal resolutions.
        </p>
        <p className="leading-relaxed">
          When {"I'm"} not working, you can find me skateboarding, playing guitar,
          or singing. These creative outlets help me maintain a balanced lifestyle
          and bring fresh perspectives to my professional work.
        </p>
      </div>
    </section>
  )
}
