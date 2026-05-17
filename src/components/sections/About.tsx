"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
};

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="space-y-6" variants={fadeUp}>
            <p className="text-sm uppercase tracking-[0.3em] text-muted">
              About
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Building thoughtful frontend experiences with product focus.
            </h2>
            <p className="text-base leading-7 text-muted sm:text-lg">
              {profile.about.intro}
            </p>
            <p className="text-base leading-7 text-muted sm:text-lg">
              {profile.about.goals}
            </p>
          </motion.div>

          <motion.div
            className="rounded-3xl border border-border/70 bg-surface/70 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
            variants={fadeUp}
          >
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted">
                  Work philosophy
                </p>
                <p className="mt-3 text-base leading-7 text-foreground">
                  {profile.about.philosophy}
                </p>
              </div>
              <div className="grid gap-3 text-sm text-muted">
                <span>FPT University · Software Engineering</span>
                <span>FPT Software Academy · Internship</span>
                <span>Focus: Frontend Web & Mobile</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
