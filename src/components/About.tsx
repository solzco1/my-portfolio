import AnimateOnScroll from "@/components/AnimateOnScroll";
import { aboutText, personalInfo, skills } from "@/data/portfolio";

const categoryLabels = {
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools",
} as const;

export default function About() {
  const groupedSkills = {
    frontend: skills.filter((s) => s.category === "frontend"),
    backend: skills.filter((s) => s.category === "backend"),
    tools: skills.filter((s) => s.category === "tools"),
  };

  return (
    <section id="about" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <AnimateOnScroll>
          <SectionHeading
            label="About Me"
            title="Crafting digital experiences with purpose"
          />
        </AnimateOnScroll>

        <div className="grid gap-10 md:grid-cols-1 md:gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimateOnScroll animation="fade-right" delay={100}>
            <div>
              <p className="mb-6 text-base leading-relaxed text-muted sm:text-lg">
                {aboutText.intro}
              </p>

              <ul className="space-y-3">
                {aboutText.highlights.map((item, index) => (
                  <AnimateOnScroll key={item} delay={150 + index * 75}>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  </AnimateOnScroll>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-2 text-sm text-muted">
                <LocationIcon />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-left" delay={200}>
            <div className="space-y-8">
              {(
                Object.entries(groupedSkills) as [
                  keyof typeof groupedSkills,
                  typeof skills,
                ][]
              ).map(([category, items], index) => (
                <AnimateOnScroll key={category} delay={250 + index * 100}>
                  <div>
                    <h3 className="mb-3 text-sm font-semibold tracking-wider text-accent-light uppercase">
                      {categoryLabels[category]}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill.name}
                          className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-foreground/80 transition-colors hover:border-accent/50 hover:bg-surface-elevated"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="mb-10 sm:mb-12 lg:mb-16">
      <p className="mb-2 text-xs font-medium tracking-widest text-accent-light uppercase sm:text-sm">
        {label}
      </p>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function LocationIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}
