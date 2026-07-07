"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { navLinks, personalInfo } from "@/data/portfolio";
import ThemeToggle from "@/components/ThemeToggle";

function scrollToSection(href: string) {
  if (href === "#" || href === "#home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const id = href.replace("#", "");
  const element = document.getElementById(id);

  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function handleNavClick(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
  onNavigate?: () => void,
) {
  if (!href.startsWith("#")) return;

  event.preventDefault();
  scrollToSection(href);
  onNavigate?.();
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, "#home", closeMenu)}
          className="text-base font-semibold tracking-tight transition-colors hover:text-accent-light sm:text-lg"
        >
          {personalInfo.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle className="lg:mr-1" />

          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.href)}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={(event) => handleNavClick(event, "#contact")}
                className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-light"
              >
                Get in Touch
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-lg border border-border/50 transition-colors hover:border-accent/50 lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
            <div className="flex w-5 flex-col items-center justify-center gap-1.5">
              <span
                className={`block h-0.5 w-5 bg-foreground transition-all duration-300 ${isOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-foreground transition-all duration-300 ${isOpen ? "scale-0 opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-foreground transition-all duration-300 ${isOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`relative z-50 overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-lg transition-all duration-300 ease-in-out lg:hidden ${isOpen ? "visible max-h-[calc(100dvh-4rem)] opacity-100" : "invisible max-h-0 opacity-0"}`}
        aria-hidden={!isOpen}
      >
        <ul className="flex flex-col gap-1 px-4 py-4 sm:px-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-lg px-4 py-3 text-base text-muted transition-colors hover:bg-surface hover:text-foreground"
                onClick={(event) =>
                  handleNavClick(event, link.href, closeMenu)
                }
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 px-4">
            <a
              href="#contact"
              className="block rounded-full bg-accent px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-accent-light"
              onClick={(event) =>
                handleNavClick(event, "#contact", closeMenu)
              }
            >
              Get in Touch
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
