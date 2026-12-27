import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <section id="skills" className="border-t border-border py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="Agentic AI on a full-stack foundation."
          description="What I use to design agents, connect them to real data and tools, and ship the product around them."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <Reveal
              key={cat.id}
              delay={i * 0.05}
              className={cn(i === 0 && "sm:col-span-2 lg:col-span-3")}
            >
              <Card className={cn("h-full", i === 0 && "border-accent/50")}>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-base font-medium text-ink">
                    {cat.title}
                  </h3>
                  <span className="font-mono text-[11px] text-muted">
                    {cat.eyebrow}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
