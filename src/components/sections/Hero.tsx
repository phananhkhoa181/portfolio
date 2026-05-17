"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const target = heroRef.current;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      target.style.setProperty("--hero-x", `${x.toFixed(2)}%`);
      target.style.setProperty("--hero-y", `${y.toFixed(2)}%`);
    },
    []
  );

  const handlePointerLeave = useCallback(() => {
    const target = heroRef.current;
    if (!target) return;
    target.style.setProperty("--hero-x", "35%");
    target.style.setProperty("--hero-y", "28%");
  }, []);

  const heroStyle = {
    "--hero-x": "35%",
    "--hero-y": "28%",
  } as CSSProperties;

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={heroStyle}
    >
      <div
        className="absolute inset-0 opacity-90"
        style={{
          backgroundImage:
            "radial-gradient(circle at var(--hero-x) var(--hero-y), rgba(37, 99, 235, 0.18), transparent 45%), radial-gradient(circle at 80% 10%, rgba(14, 165, 233, 0.12), transparent 40%), radial-gradient(circle at 50% 70%, rgba(16, 185, 129, 0.1), transparent 45%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,rgba(255,255,255,0.04)_50%,transparent_100%)] opacity-20"
        aria-hidden="true"
      />
      <motion.div
        className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#4ede84]/10 blur-3xl"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pb-16 pt-28">
        <motion.div
          className="flex max-w-2xl flex-col items-center gap-6 text-center"
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          <motion.div
            className="inline-flex w-fit items-center gap-3 rounded-full border border-border/70 bg-surface/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-muted backdrop-blur"
            variants={fadeUp}
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            Open to internship &amp; fresher roles
          </motion.div>

          <motion.h1
            className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            variants={fadeUp}
          >
            {profile.name}
            <span className="block text-muted">{profile.role}</span>
          </motion.h1>

          <motion.p
            className="max-w-2xl text-base leading-7 text-muted sm:text-lg"
            variants={fadeUp}
          >
            {profile.headline}
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3 text-sm text-muted"
            variants={fadeUp}
          >
            {profile.heroStack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border/70 bg-surface/60 px-3 py-1 backdrop-blur"
              >
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div className="flex flex-wrap gap-4" variants={fadeUp}>
            <a
              href="#projects"
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white transition hover:translate-y-[-1px] hover:text-white"
              style={{ color: "#ffffff" }}
            >
              View featured projects
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border/80 bg-surface/40 px-6 text-sm font-semibold text-foreground backdrop-blur transition hover:border-accent/60"
            >
              Contact recruiter
            </a>
          </motion.div>

          <motion.div className="flex flex-wrap items-center justify-center gap-3 text-sm" variants={fadeUp}>
            <a
              href={`mailto:${profile.links.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/70 px-4 py-2 text-muted transition hover:border-accent hover:text-foreground"
              aria-label="Email"
            >
              {profile.links.email}
            </a>
            <a
              href={profile.links.github}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/70 px-4 py-2 text-foreground transition hover:border-accent"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border/70 bg-white">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.9 1.54 2.36 1.1 2.94.84.09-.65.35-1.1.64-1.35-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 .64-2.27-.06-.25-.28-1.27.06-2.64 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.9-1.3 2.74-1.03 2.74-1.03.34 1.37.12 2.39.06 2.64.4.27.64 1.17.64 2.27 0 3.85-2.35 4.7-4.58 4.95.36.3.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2z" />
                </svg>
              </span>
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/70 px-4 py-2 text-foreground transition hover:border-accent"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border/70 bg-white">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.6 4.74 6v6.35h-4v-5.63c0-1.34-.02-3.07-1.87-3.07-1.88 0-2.17 1.46-2.17 2.97v5.73H9z" />
                </svg>
              </span>
              LinkedIn
            </a>
          </motion.div>

        </motion.div>
      </div>
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 inline-flex -translate-x-1/2 items-center justify-center text-muted transition hover:text-foreground"
        variants={fadeUp}
        initial="initial"
        animate="animate"
        aria-label="Scroll to next section"
      >
        <span className="block h-4 w-4 rotate-45 border-b-2 border-r-2 border-current" />
      </motion.a>
    </section>
  );
}
