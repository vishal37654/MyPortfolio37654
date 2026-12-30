import { useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  Code,
  Database,
  Stack,
  ShieldCheck,
} from "@phosphor-icons/react";
import { RESUME, type ProjectItem } from "../data/resume";
import { TextScramble } from "./TextScramble";

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const [tab, setTab] = useState<"highlights" | "architecture">("highlights");

  return (
    <motion.article
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-emerald-500/40 sm:p-8"
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <span className="font-mono text-xs text-emerald-500">
              {project.role}
            </span>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {project.subtitle}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
            {index === 0 ? (
              <Stack size={20} weight="duotone" />
            ) : (
              <ShieldCheck size={20} weight="duotone" />
            )}
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
            >
              <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                {m.value}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive View Switch */}
        <div className="mt-6 flex gap-2 border-b border-[var(--border-subtle)] pb-3">
          <button
            type="button"
            onClick={() => setTab("highlights")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
              tab === "highlights"
                ? "bg-emerald-500 font-semibold text-slate-950"
                : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Code size={14} />
            Key Deliverables
          </button>
          <button
            type="button"
            onClick={() => setTab("architecture")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
              tab === "architecture"
                ? "bg-emerald-500 font-semibold text-slate-950"
                : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Database size={14} />
            System Architecture
          </button>
        </div>

        {/* Tab Content */}
        {tab === "highlights" ? (
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
              >
                <Check
                  size={15}
                  weight="bold"
                  className="mt-1 shrink-0 text-emerald-500"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 space-y-3">
            {project.architecture.map((tier) => (
              <div
                key={tier.layer}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5"
              >
                <div className="font-mono text-xs font-semibold text-emerald-500">
                  {tier.layer}
                </div>
                <div className="mt-1 text-sm text-[var(--text-secondary)]">
                  {tier.detail}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stack Pills */}
      <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24"
    >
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
              text="02 // Projects"
              trigger="inView"
              className="text-xs uppercase tracking-widest text-emerald-500"
            />
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Production Systems Built
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Full-stack products architected and shipped as sole developer — from relational database schemas to responsive React interfaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {RESUME.projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
