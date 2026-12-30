import { useEffect, useRef, useState } from "react";

const DEFAULT_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>[]{}*#@$%&";

export interface TextScrambleProps {
  text: string;
  className?: string;
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3";
  /** Trigger on initial mount or when scrolled into view */
  trigger?: "mount" | "inView";
  /** Base delay before first character locks (ms) */
  initialDelayMs?: number;
  /** Per-character stagger for settle deadline (ms) */
  staggerMs?: number;
  /** Glyph set to cycle through */
  glyphs?: string;
  /** Replay scramble on pointer hover */
  replayOnHover?: boolean;
}

export function TextScramble({
  text,
  className = "",
  as: Tag = "span",
  trigger = "mount",
  initialDelayMs = 140,
  staggerMs = 28,
  glyphs = DEFAULT_GLYPHS,
  replayOnHover = false,
}: TextScrambleProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [hasTriggered, setHasTriggered] = useState(trigger === "mount");
  const [runId, setRunId] = useState(0);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const [displayText, setDisplayText] = useState(() =>
    prefersReducedMotion ? text : text,
  );

  // IntersectionObserver for "inView" trigger
  useEffect(() => {
    if (trigger !== "inView" || hasTriggered) return;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setHasTriggered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHasTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [trigger, hasTriggered]);

  // requestAnimationFrame loop with per-character settle deadline
  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayText(text);
      return;
    }

    if (!hasTriggered) return;

    const startTime = performance.now();
    const chars = Array.from(text);
    const deadlines = chars.map(
      (_, i) => startTime + initialDelayMs + i * staggerMs,
    );

    const step = (now: number) => {
      let allSettled = true;
      let next = "";

      for (let i = 0; i < chars.length; i++) {
        const targetChar = chars[i];
        if (targetChar === " " || targetChar === "\n") {
          next += targetChar;
          continue;
        }

        if (now >= deadlines[i]) {
          next += targetChar;
        } else {
          allSettled = false;
          const randomIndex = Math.floor(Math.random() * glyphs.length);
          next += glyphs[randomIndex];
        }
      }

      setDisplayText(next);

      if (!allSettled) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [text, hasTriggered, runId, initialDelayMs, staggerMs, glyphs, prefersReducedMotion]);

  const handleMouseEnter = () => {
    if (replayOnHover && !prefersReducedMotion) {
      setRunId((id) => id + 1);
    }
  };

  return (
    <Tag
      ref={hostRef as never}
      aria-label={text}
      onMouseEnter={handleMouseEnter}
      className={`font-mono tabular-nums ${className}`}
    >
      <span aria-hidden="true">{displayText}</span>
    </Tag>
  );
}
