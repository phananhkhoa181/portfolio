"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          className="space-y-10"
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="space-y-4" variants={fadeUp}>
            <p className="text-sm uppercase tracking-[0.3em] text-muted">
              Skills
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Focused on UI systems, performance, and stability.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Grouped by domain so recruiters can scan strengths quickly.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            variants={fadeUp}
          >
            {profile.skills.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-border/70 bg-surface/70 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">
                  {group.title}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm text-foreground">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border/70 bg-surface-2/70 px-3 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
