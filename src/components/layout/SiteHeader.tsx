"use client";

import { useEffect, useState } from "react";

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        isScrolled
          ? "border-b border-border/70 bg-surface/85 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] uppercase text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          Khoa
        </div>
        <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
          <a
            href="#about"
            className="relative transition hover:text-foreground after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition after:duration-300 hover:after:scale-x-100"
          >
            About
          </a>
          <a
            href="#skills"
            className="relative transition hover:text-foreground after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition after:duration-300 hover:after:scale-x-100"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="relative transition hover:text-foreground after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition after:duration-300 hover:after:scale-x-100"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="relative transition hover:text-foreground after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition after:duration-300 hover:after:scale-x-100"
          >
            Experience
          </a>
          <a
            href="#contact"
            className="relative transition hover:text-foreground after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition after:duration-300 hover:after:scale-x-100"
          >
            Contact
          </a>
        </nav>
        <a
          href="#contact"
          className="inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition hover:border-accent hover:bg-white"
        >
          Hire me
        </a>
      </div>
    </header>
  );
}
