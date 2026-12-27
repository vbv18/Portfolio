import { Fragment } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const agentic = projects.filter((p) => p.kind === "agentic");
const foundation = projects.filter((p) => p.kind === "foundation");

export function Projects() {
  return (
    <section id="projects" className="border-t border-border py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Projects"
          title="Agents that do real work."
          description="Two agentic products, built end to end. Try the live versions or read the code."
        />

        <div className="space-y-6">
          {agentic.map((project) => (
            <Reveal key={project.id}>
              <AgenticCard project={project} />
            </Reveal>
          ))}
        </div>

        <h3 className="mb-5 mt-14 font-display text-xl font-medium text-ink">
          Backend foundation
        </h3>
        <div className="space-y-6">
          {foundation.map((project) => (
            <Reveal key={project.id}>
              <FoundationCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AgenticCard({ project }: { project: Project }) {
  return (
    <Card className="p-0">
      <div className="p-6 md:p-8">
        <ProjectHeader project={project} />
        <p className="mt-5 max-w-3xl leading-relaxed text-ink">
          {project.overview}
        </p>
        {project.flow && <Flow steps={project.flow} />}
      </div>

      {project.facts && (
        <dl className="grid grid-cols-3 divide-x divide-border border-y border-border">
          {project.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col-reverse justify-end gap-1 px-3 py-4 sm:px-6 md:px-8"
            >
              <dt className="text-xs leading-snug text-muted sm:text-sm">
                {fact.label}
              </dt>
              <dd className="font-display text-xl font-medium text-accent sm:text-2xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h4 className="text-sm font-medium text-ink">What I built</h4>
          <Highlights items={project.highlights} />
        </div>
        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-medium text-ink">Result</h4>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.impact}
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-medium text-ink">Built with</h4>
            <TechList items={project.tech} />
          </div>
        </div>
      </div>
    </Card>
  );
}

function FoundationCard({ project }: { project: Project }) {
  return (
    <Card>
      <ProjectHeader project={project} />
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink">
        {project.overview}
      </p>
      <details className="group mt-4">
        <summary className="w-fit cursor-pointer text-sm text-muted transition-colors hover:text-ink">
          Engineering details
        </summary>
        <Highlights items={project.highlights} />
      </details>
      <div className="mt-5">
        <TechList items={project.tech} />
      </div>
    </Card>
  );
}

function ProjectHeader({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h3 className="font-display text-2xl font-medium text-ink">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted">
          {project.tagline} · {project.duration}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        {project.liveUrl && (
          <Button size="sm" asChild>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.title} live demo`}
            >
              <ExternalLink size={14} strokeWidth={1.75} />
              Live demo
            </a>
          </Button>
        )}
        {project.githubUrl && (
          <Button variant="outline" size="sm" asChild>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.title} code on GitHub`}
            >
              <GithubIcon width={14} height={14} />
              Code
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      {steps.map((step, i) => (
        <Fragment key={step}>
          {i > 0 && (
            <li aria-hidden="true" className="pl-3 text-circuit sm:pl-0">
              <ArrowRight size={14} className="rotate-90 sm:rotate-0" />
            </li>
          )}
          <li className="w-fit rounded-sm border border-border bg-surface-2 px-3 py-1.5 font-mono text-xs text-ink">
            {step}
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-relaxed text-muted"
        >
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function TechList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <Badge key={t}>{t}</Badge>
      ))}
    </div>
  );
}
