import { motion } from "motion/react";
import { Briefcase, CheckCircle, MapPin, CalendarBlank } from "@phosphor-icons/react";
import { RESUME } from "../data/resume";
import { TextScramble } from "./TextScramble";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <TextScramble
              text="01 // Experience"
              trigger="inView"
              className="text-xs uppercase tracking-widest text-emerald-500"
            />
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Professional Journey
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Delivering end-to-end full-stack features in Agile engineering teams, from API design to database query optimization.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Timeline Card */}
          <div className="lg:col-span-8">
            {RESUME.experience.map((exp, idx) => (
              <motion.article
                key={exp.company + idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
                      <Briefcase size={24} weight="duotone" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      <p className="text-base font-medium text-emerald-500">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1 font-mono text-xs text-[var(--text-secondary)] sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-500">
                      <CalendarBlank size={14} />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                      <MapPin size={13} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {exp.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                    >
                      <CheckCircle
                        size={18}
                        weight="fill"
                        className="mt-1 shrink-0 text-emerald-500"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Engineering Snapshot / Code Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-4"
          >
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    developer.profile.ts
                  </span>
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </div>
                </div>
                <pre className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                  <code>{`const engineer = {
  name: "Vishal O",
  role: "Full-Stack Developer",
  focus: [
    "React.js + TypeScript",
    "Spring Boot & .NET APIs",
    "SQL Server / MySQL Tuning"
  ],
  methodology: "Agile / Scrum",
  ownership: "Sole Product Dev"
};`}</code>
                </pre>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
                  <div className="font-mono text-xl font-bold text-emerald-500">
                    2+
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    Sole-Owned Products
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
                  <div className="font-mono text-xl font-bold text-emerald-500">
                    3-Tier
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    UI · API · SQL Ownership
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
