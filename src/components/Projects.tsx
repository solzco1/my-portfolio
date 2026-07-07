import AnimateOnScroll from "@/components/AnimateOnScroll";
import { projects, type Project } from "@/data/portfolio";

const imageGradients: Record<Project["imageGradient"], string> = {
  violet: "from-violet-600 to-purple-900",
  blue: "from-blue-600 to-indigo-900",
  cyan: "from-cyan-500 to-blue-800",
};

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-surface/50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <AnimateOnScroll>
          <div className="mb-10 sm:mb-12 lg:mb-16">
            <p className="mb-2 text-xs font-medium tracking-widest text-accent-light uppercase sm:text-sm">
              Projects
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
              Selected work
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted sm:mt-4 sm:text-base">
              A collection of projects that showcase my skills in marketing,
              strategy, and driving business growth.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <AnimateOnScroll key={project.title} animation="scale" delay={index * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5">
                <div
                  className={`relative aspect-[16/10] bg-gradient-to-br ${imageGradients[project.imageGradient]}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm">
                      <ImagePlaceholderIcon />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="mb-2 text-base font-semibold transition-colors group-hover:text-accent-light sm:text-lg">
                    {project.title}
                  </h3>

                  <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-light"
                  >
                    View Project
                    <ArrowRightIcon />
                  </a>
                </div>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImagePlaceholderIcon() {
  return (
    <svg
      className="h-8 w-8 text-white/70"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 8l4 4m0 0l-4 4m4-4H3"
      />
    </svg>
  );
}
