import { ArrowUp } from "@phosphor-icons/react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { RESUME } from "../data/resume";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="font-mono text-xs text-[var(--text-muted)]">
          {RESUME.name} · {RESUME.headline} · {RESUME.location}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={RESUME.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-[var(--border-subtle)] p-2 text-[#0A66C2] transition-colors hover:border-[#0A66C2]/50"
          >
            <FaLinkedin size={16} />
          </a>
          <a
            href={RESUME.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-[var(--border-subtle)] p-2 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <FaGithub size={16} />
          </a>
          <a
            href={RESUME.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="rounded-lg border border-[var(--border-subtle)] p-2 text-[#25D366] transition-colors hover:border-[#25D366]/50"
          >
            <FaWhatsapp size={16} />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-emerald-500/50 hover:text-emerald-500"
          >
            <ArrowUp size={14} />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
