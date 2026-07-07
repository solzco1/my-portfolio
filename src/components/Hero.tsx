import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden px-4 pt-16 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8"
    >
      <div className="hero-gradient-bg absolute inset-0" aria-hidden="true" />

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="hero-orb absolute -top-32 -left-32 h-64 w-64 rounded-full bg-purple-600/40 blur-[80px] sm:h-[500px] sm:w-[500px] sm:blur-[100px]" />
        <div className="hero-orb-delayed absolute top-1/4 -right-24 h-56 w-56 rounded-full bg-blue-500/35 blur-[80px] sm:h-[450px] sm:w-[450px] sm:blur-[100px]" />
        <div className="hero-orb-slow absolute bottom-0 left-1/4 h-48 w-48 rounded-full bg-violet-500/30 blur-[80px] sm:h-[400px] sm:w-[400px] sm:blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400/15 blur-[80px]" />
      </div>

      <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="animate-fade-in-up mb-4 text-sm font-medium tracking-widest text-violet-600 uppercase dark:text-violet-300">
          Hello, I&apos;m
        </p>

        <h1 className="animate-fade-in-up animation-delay-100 mb-4 text-4xl font-bold tracking-tight sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="gradient-text">{personalInfo.name}</span>
        </h1>

        <p className="animate-fade-in-up animation-delay-200 mb-2 text-xl font-medium text-slate-800 sm:mb-3 sm:text-2xl md:text-3xl dark:text-white/95">
          {personalInfo.title}
        </p>

        <p className="animate-fade-in-up animation-delay-300 mb-3 text-base text-blue-700 sm:mb-4 sm:text-lg md:text-xl dark:text-blue-200">
          {personalInfo.subtitle}
        </p>

        <p className="animate-fade-in-up animation-delay-300 mx-auto mb-8 max-w-2xl px-2 text-base text-slate-600 sm:mb-10 sm:text-lg dark:text-slate-300">
          {personalInfo.tagline}
        </p>

        <div className="animate-fade-in-up animation-delay-400 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all hover:from-violet-500 hover:to-blue-500 hover:shadow-violet-500/50 sm:px-8"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-slate-300/60 bg-white/60 px-6 py-3 text-center text-sm font-semibold text-slate-800 backdrop-blur-sm transition-all hover:border-slate-400 hover:bg-white/80 sm:px-8 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-white/40 dark:hover:bg-white/10"
          >
            Contact Me
          </a>
        </div>

        <div className="animate-fade-in-up animation-delay-400 mt-10 flex items-center justify-center gap-5 sm:mt-16 sm:gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 transition-colors hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 transition-colors hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            href={personalInfo.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 transition-colors hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            aria-label="Twitter"
          >
            <TwitterIcon />
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-slate-500 transition-colors hover:text-slate-800 sm:bottom-8 dark:text-slate-400 dark:hover:text-white"
        aria-label="Scroll to about section"
      >
        <ChevronDownIcon />
      </a>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      className="h-6 w-6 animate-bounce"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 9l-7 7-7-7"
      />
    </svg>
  );
}
