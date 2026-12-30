import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Moon,
  Sun,
  List,
  X,
  FileArrowDown,
} from "@phosphor-icons/react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { RESUME } from "../data/resume";
import { useTheme } from "../context/ThemeContext";

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 font-mono text-xs font-bold text-emerald-500 transition-transform group-hover:scale-105">
            {RESUME.initials}
          </span>
          <span className="font-mono text-sm">
            vishal<span className="text-emerald-500">.dev</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-emerald-500"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={RESUME.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[#0A66C2] transition-colors hover:border-[#0A66C2]/50 sm:inline-flex"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href={RESUME.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:inline-flex"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={RESUME.resumePdf}
            download="Vishal_O_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-500 transition-colors hover:bg-emerald-500 hover:text-slate-950 lg:inline-flex"
          >
            <FileArrowDown size={15} weight="bold" />
            Resume
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] transition-colors hover:border-emerald-500/50 hover:text-emerald-500"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-emerald-500"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                <a
                  href={RESUME.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] py-2 text-xs font-medium text-[var(--text-primary)]"
                >
                  <FaLinkedin size={16} className="text-[#0A66C2]" /> LinkedIn
                </a>
                <a
                  href={RESUME.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] py-2 text-xs font-medium text-[var(--text-primary)]"
                >
                  <FaGithub size={16} /> GitHub
                </a>
                <a
                  href={RESUME.resumePdf}
                  download="Vishal_O_Resume.pdf"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 py-2 text-xs font-semibold text-slate-950"
                >
                  <FileArrowDown size={16} /> PDF
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
