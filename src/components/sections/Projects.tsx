"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          className="space-y-10"
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="space-y-4" variants={fadeUp}>
            <p className="text-sm uppercase tracking-[0.3em] text-muted">
              Featured projects
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Product work grounded in real problems and clear UX.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Each project highlights stack, impact, and key capabilities.
            </p>
          </motion.div>

          <div className="space-y-10">
            {profile.projects.map((project, index) => {
              const hasLive = Boolean(project.links.live);
              const hasGithub = Boolean(project.links.github);

              return (
                <motion.article
                  key={project.name}
                  className="rounded-3xl border border-border/70 bg-surface/70 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.25)] lg:p-10"
                  variants={fadeUp}
                >
                  <div className="grid gap-8 lg:grid-cols-[1.1fr_1.4fr]">
                    <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-surface-2/60">
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage:
                            project.name === "SnakeAid"
                              ? "radial-gradient(circle at top, rgba(34, 197, 94, 0.18), transparent 55%)"
                              : project.name === "EzyFix"
                              ? "radial-gradient(circle at top, rgba(59, 130, 246, 0.18), transparent 55%)"
                              : "radial-gradient(circle at top, rgba(239, 68, 68, 0.18), transparent 55%)",
                        }}
                      />
                      {project.name === "SnakeAid" && (
                        <div
                          className="absolute inset-0 bg-center bg-no-repeat opacity-15"
                          style={{
                            backgroundImage:
                              "url(/images/projects/snakeaid/snakeaid_logo.png)",
                            backgroundSize: "68%",
                          }}
                          aria-hidden="true"
                        />
                      )}
                      {project.name === "EzyFix" && (
                        <div
                          className="absolute inset-0 bg-center bg-no-repeat opacity-12"
                          style={{
                            backgroundImage:
                              "url(/images/projects/ezyfix/Logo.png)",
                            backgroundSize: "30%",
                          }}
                          aria-hidden="true"
                        />
                      )}
                      {project.name === "Cinema Booking System" && (
                        <div
                          className="absolute inset-0 bg-center bg-no-repeat opacity-12"
                          style={{
                            backgroundImage:
                              "url(/images/projects/CinemabookingSystem/logoapp.png)",
                            backgroundSize: "52%",
                          }}
                          aria-hidden="true"
                        />
                      )}
                      <div className="relative flex h-full min-h-[220px] flex-col justify-between p-6 text-left">
                        <p className="text-xs uppercase tracking-[0.3em] text-muted">
                          Project 0{index + 1}
                        </p>
                        <div className="mt-10">
                          <h3 className="text-2xl font-semibold text-foreground">
                            {project.name}
                          </h3>
                          <p className="mt-2 text-sm text-muted">
                            {project.summary}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-6">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-muted">
                          Tech stack
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2 text-sm text-foreground">
                          {project.stack.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-border/70 bg-surface-2/60 px-3 py-1"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-muted">
                          Key features
                        </p>
                        <ul className="mt-3 grid gap-2 text-sm text-foreground">
                          {project.features.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={hasGithub ? project.links.github : "#"}
                          className={`inline-flex h-11 items-center justify-center rounded-full border border-border/80 px-5 text-sm font-semibold text-foreground transition ${
                            hasGithub
                              ? "hover:border-accent/60"
                              : "cursor-not-allowed opacity-50"
                          }`}
                          aria-disabled={!hasGithub}
                        >
                          GitHub
                        </a>
                        <a
                          href={hasLive ? project.links.live : "#"}
                          className={`inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-semibold text-white transition ${
                            hasLive
                              ? "hover:translate-y-[-1px] hover:text-white"
                              : "cursor-not-allowed opacity-50"
                          }`}
                          aria-disabled={!hasLive}
                          style={{ color: "#ffffff" }}
                        >
                          Live demo
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
