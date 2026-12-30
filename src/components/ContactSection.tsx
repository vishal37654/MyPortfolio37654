import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  EnvelopeSimple,
  MapPin,
  PaperPlaneTilt,
  Phone,
} from "@phosphor-icons/react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { RESUME } from "../data/resume";
import { TextScramble } from "./TextScramble";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleCopy = (field: "email" | "phone", value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Recruiter"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );
    window.location.href = `mailto:${RESUME.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section
      id="contact"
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
            text="05 // Contact"
            trigger="inView"
            className="text-xs uppercase tracking-widest text-emerald-500"
          />
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Let&apos;s Build Something Production-Grade
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
            Actively seeking software engineering opportunities across React.js, Java Spring Boot, .NET, and SQL Server. Reach out directly or send a message below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-3.5 overflow-hidden">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
                  <EnvelopeSimple size={20} />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                    Email
                  </div>
                  <a
                    href={RESUME.emailHref}
                    className="block truncate text-sm font-medium text-[var(--text-primary)] hover:text-emerald-500"
                  >
                    {RESUME.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("email", RESUME.email)}
                aria-label="Copy email"
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-2 font-mono text-xs transition-all ${
                  copiedField === "email"
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-500"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-emerald-500"
                }`}
              >
                {copiedField === "email" ? (
                  <>
                    <Check size={15} weight="bold" />
                    <span>Copied</span>
                  </>
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                    Phone
                  </div>
                  <a
                    href={RESUME.phoneHref}
                    className="text-sm font-medium text-[var(--text-primary)] hover:text-emerald-500"
                  >
                    +91 {RESUME.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", RESUME.phone)}
                aria-label="Copy phone"
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-2 font-mono text-xs transition-all ${
                  copiedField === "phone"
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-500"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-emerald-500"
                }`}
              >
                {copiedField === "phone" ? (
                  <>
                    <Check size={15} weight="bold" />
                    <span>Copied</span>
                  </>
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
                <MapPin size={20} />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  Location
                </div>
                <div className="text-sm font-medium text-[var(--text-primary)]">
                  {RESUME.location}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
              <a
                href={RESUME.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#0A66C2]/50 hover:text-[#0A66C2]"
              >
                <FaLinkedin size={18} className="text-[#0A66C2]" />
                LinkedIn
              </a>
              <a
                href={RESUME.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <FaGithub size={18} />
                GitHub
              </a>
              <a
                href={RESUME.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#25D366]/50 hover:text-[#25D366]"
              >
                <FaWhatsapp size={18} className="text-[#25D366]" />
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Hiring Manager / Recruiter"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, team, or project..."
                className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
              >
                <PaperPlaneTilt size={16} weight="bold" />
                Send Message
              </button>
              {sent && (
                <span className="font-mono text-xs text-emerald-500">
                  Opening your email client...
                </span>
              )}
            </div>
          </motion.form>
        </div>
      </div>

      {/* Copy Acknowledgement Toast */}
      <AnimatePresence>
        {copiedField && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-[var(--bg-surface)] px-4 py-3 font-mono text-xs font-medium text-[var(--text-primary)] shadow-xl shadow-emerald-500/10 backdrop-blur-md"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-slate-950">
              <Check size={12} weight="bold" />
            </span>
            <span>
              {copiedField === "email"
                ? "Email copied to clipboard"
                : "Phone number copied to clipboard"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
