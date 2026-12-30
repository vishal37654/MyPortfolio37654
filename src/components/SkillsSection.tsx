import { useState } from "react";
import { motion } from "motion/react";
import { Cpu, Database, Layout, Wrench } from "@phosphor-icons/react";
import { RESUME, type SkillCategory } from "../data/resume";
import { TechStack3D } from "./three/TechStack3D";
import { TextScramble } from "./TextScramble";

const CATEGORY_ICONS: Record<SkillCategory["id"], typeof Layout> = {
  frontend: Layout,
  backend: Cpu,
  databases: Database,
  tools: Wrench,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredSkills =
    activeCategory === "all"
      ? RESUME.skills
      : RESUME.skills.filter((s) => s.id === activeCategory);

  return (
    <section
      id="skills"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <TextScramble
              text="03 // Technical Stack"
              trigger="inView"
              className="text-xs uppercase tracking-widest text-emerald-500"
            />
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Skills & 3D Tech Constellation
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                activeCategory === "all"
                  ? "bg-emerald-500 font-semibold text-slate-950"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              All
            </button>
            {RESUME.skills.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                  activeCategory === cat.id
                    ? "bg-emerald-500 font-semibold text-slate-950"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* 3D Interactive Constellation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <TechStack3D activeCategory={activeCategory} />
          </motion.div>

          {/* Categorized Skills Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {filteredSkills.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id];
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-emerald-500/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
                      <Icon size={18} weight="duotone" />
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {category.label}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {category.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
