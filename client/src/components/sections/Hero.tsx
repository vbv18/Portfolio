import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/icons/brand-icons";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { useTypewriter } from "@/hooks/use-typewriter";
import { scrollToId } from "@/utils/dom";

const consoleLines = [
  "> whoami",
  "Vaibhav, builder of AI agents",
  "> cat background.txt",
  "ECE student at LNMIIT, class of 2027",
  "Interned at BEL, decoding radar data",
  "> cat highlights.txt",
  "AIR 2217 in GATE 2026 (EC)",
  "Elected Student Senator, 2026–27",
  "> echo $STATUS",
  profile.status,
];

const quickFacts = [
  { label: "Focus", value: "Agentic AI" },
  { label: "Core stack", value: "LangGraph, Node.js, React, TypeScript" },
  {
    label: "Education",
    value: `B.Tech, LNMIIT · graduating ${profile.graduation}`,
  },
  { label: "Location", value: profile.location },
];

export function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { output, doneIndex } = useTypewriter(
    consoleLines,
    14,
    120,
    prefersReducedMotion,
  );

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center pt-16"
    >
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-circuit opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-circuit" />
            </span>
            <span className="text-xs text-muted">{profile.status}</span>
          </div>

          <p className="mb-3 font-display text-lg text-ink">
            {profile.name}
            <span className="text-accent"> · AI Engineer</span>
          </p>

          <h1 className="font-display text-4xl font-medium leading-[1.08] text-balance text-ink sm:text-5xl lg:text-6xl">
            {profile.tagline}
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
            {profile.shortBio}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button onClick={() => scrollToId("projects")}>
              View projects
              <ArrowRight size={15} strokeWidth={1.75} />
            </Button>
            <Button variant="outline" className="bg-canvas" asChild>
              <a href="/resume.pdf" download="Vaibhav_Garg_Resume.pdf">
                <ArrowDownToLine size={15} strokeWidth={1.75} />
                Download résumé
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
              >
                <GithubIcon width={18} height={18} />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon width={18} height={18} />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href={profile.x}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="X profile"
              >
                <XIcon width={16} height={16} />
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="min-w-0"
        >
          <div className="overflow-hidden rounded-md border border-border bg-surface">
            <div className="flex items-center gap-1.5 border-b border-border bg-surface-2 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
              <span className="ml-3 font-mono text-[11px] text-muted">
                about-me
              </span>
            </div>
            <p className="sr-only">{consoleLines.join(". ")}</p>
            <div
              aria-hidden="true"
              className="p-5 font-mono text-[13px] leading-relaxed"
            >
              {consoleLines.map((line, i) => {
                const text = output[i];
                const isCurrentLine =
                  i === doneIndex + 1 && text.length < line.length;
                return (
                  <div
                    key={line}
                    className="min-h-[1.6em] whitespace-pre-wrap py-0.5"
                  >
                    <span
                      className={
                        line.startsWith(">") ? "text-circuit" : "text-ink"
                      }
                    >
                      {text}
                    </span>
                    {isCurrentLine && (
                      <span className="animate-blink text-accent">▍</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="container-page w-full pb-12">
        <dl className="grid gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {quickFacts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-xs text-muted">{fact.label}</dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
