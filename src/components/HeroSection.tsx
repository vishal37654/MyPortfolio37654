import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  EnvelopeSimple,
  FileArrowDown,
  MapPin,
  Phone,
  TerminalWindow,
} from "@phosphor-icons/react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { RESUME } from "../data/resume";
import { DeveloperCoreScene } from "./three/DeveloperCoreScene";
import { TextScramble } from "./TextScramble";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const coreY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[calc(100dvh-64px)] items-center overflow-hidden py-14 sm:py-20"
    >
      {/* Subtle Architectural Grid + Single Emerald Radial Glow */}
      <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          style={{ y: textY, opacity: heroOpacity }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Status Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <TextScramble
              text="Trainee Software Engineer @ Aadasteck · Open to SWE Roles"
              className="text-xs font-medium text-emerald-500"
              staggerMs={18}
              replayOnHover
            />
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl lg:leading-[1.04]">
            {RESUME.name}
            <span className="mt-2 block text-2xl font-medium text-[var(--text-secondary)] sm:text-3xl lg:text-4xl">
              {RESUME.headline}{" "}
              <span className="text-emerald-500">building</span>{" "}
              <span className="italic">production</span> web systems.
            </span>
          </h1>

          {/* Stack strip */}
          <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
            <TerminalWindow size={16} className="text-emerald-500" />
            <span>React.js</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span>Spring Boot</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span>.NET (C#)</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span>MS SQL Server & MySQL</span>
          </div>

          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {RESUME.summary}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
            >
              View Featured Systems
              <ArrowRight
                size={16}
                weight="bold"
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={RESUME.resumePdf}
              download="Vishal_O_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-emerald-500/60 hover:text-emerald-500"
            >
              <FileArrowDown size={18} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-emerald-500"
            >
              Get in Touch
            </a>
          </div>

          {/* Direct Metadata Links */}
          <div className="mt-10 grid grid-cols-1 gap-2.5 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:grid-cols-2 md:flex md:flex-wrap md:items-center md:gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-emerald-500" />
              {RESUME.location}
            </span>
            <a
              href={RESUME.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-500"
            >
              <EnvelopeSimple size={15} className="text-emerald-500" />
              {RESUME.email}
            </a>
            <a
              href={RESUME.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-500"
            >
              <Phone size={15} className="text-emerald-500" />
              {RESUME.phone}
            </a>
            <a
              href={RESUME.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A66C2]"
            >
              <FaLinkedin size={15} className="text-[#0A66C2]" />
              LinkedIn
            </a>
            <a
              href={RESUME.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <FaGithub size={15} className="text-[var(--text-primary)]" />
              GitHub
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Developer Core */}
        <motion.div
          style={{ y: coreY, opacity: heroOpacity }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <DeveloperCoreScene />
        </motion.div>
      </div>
    </section>
  );
}
