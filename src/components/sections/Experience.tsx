"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          className="space-y-10"
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="space-y-4" variants={fadeUp}>
            <p className="text-sm uppercase tracking-[0.3em] text-muted">
              Experience
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Education and hands-on product experience.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
              A timeline view to show growth, focus areas, and contribution.
            </p>
          </motion.div>

          <div className="space-y-6">
            {profile.experience.map((item) => (
              <motion.div
                key={item.title}
                className="rounded-3xl border border-border/70 bg-surface/70 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
                variants={fadeUp}
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted">{item.role}</p>
                  </div>
                  <span className="text-sm font-medium text-muted">
                    {item.period}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-foreground">
                  {item.details}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
