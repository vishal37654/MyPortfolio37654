import { motion } from "motion/react";
import { GraduationCap } from "@phosphor-icons/react";
import { RESUME } from "../data/resume";
import { TextScramble } from "./TextScramble";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <TextScramble
            text="04 // Education"
            trigger="inView"
            className="text-xs uppercase tracking-widest text-emerald-500"
          />
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Academic Foundation
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {RESUME.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-emerald-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
                    <GraduationCap size={18} weight="duotone" />
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-xs text-emerald-500">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-3 font-mono text-xs text-[var(--text-muted)]">
                Credential // {edu.tag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
