"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

export default function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="space-y-6" variants={fadeUp}>
            <p className="text-sm uppercase tracking-[0.3em] text-muted">
              Contact
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Open to internship and fresher frontend opportunities.
            </h2>
            <p className="max-w-xl text-base leading-7 text-muted sm:text-lg">
              If you need a frontend engineer focused on UX, performance, and
              clear communication, feel free to reach out.
            </p>
            <a
              href={`mailto:${profile.links.email}`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-white transition hover:translate-y-[-1px] hover:text-white"
              style={{ color: "#ffffff" }}
            >
              Send email
            </a>
          </motion.div>

          <motion.div
            className="rounded-3xl border border-border/70 bg-surface/70 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
            variants={fadeUp}
          >
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted">
                  Contact info
                </p>
                <p className="mt-3 text-base text-foreground">
                  {profile.links.email}
                </p>
              </div>
              <div className="grid gap-3 text-sm">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl border border-border/70 bg-surface-2/80 px-4 py-3 text-foreground transition hover:-translate-y-0.5 hover:border-accent"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-white">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.9 1.54 2.36 1.1 2.94.84.09-.65.35-1.1.64-1.35-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 .64-2.27-.06-.25-.28-1.27.06-2.64 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.9-1.3 2.74-1.03 2.74-1.03.34 1.37.12 2.39.06 2.64.4.27.64 1.17.64 2.27 0 3.85-2.35 4.7-4.58 4.95.36.3.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2z" />
                    </svg>
                  </span>
                  <span className="font-semibold">GitHub</span>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl border border-border/70 bg-surface-2/80 px-4 py-3 text-foreground transition hover:-translate-y-0.5 hover:border-accent"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-white">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.6 4.74 6v6.35h-4v-5.63c0-1.34-.02-3.07-1.87-3.07-1.88 0-2.17 1.46-2.17 2.97v5.73H9z" />
                    </svg>
                  </span>
                  <span className="font-semibold">LinkedIn</span>
                </a>
              </div>
              <div className="rounded-2xl border border-border/70 bg-surface-2/70 p-4 text-sm text-muted">
                Open to small freelance work, internships, and collaborations.
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
