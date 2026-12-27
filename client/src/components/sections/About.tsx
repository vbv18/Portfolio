import {
  Workflow,
  Wrench,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { aboutCards } from "@/data/history";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";

const icons: Record<string, LucideIcon> = {
  Workflow,
  Wrench,
  ShieldCheck,
};

export function About() {
  return (
    <section
      id="about"
      className="border-t border-border bg-surface-2/40 py-20 md:py-28"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="About"
          title="The model is one part. I build the rest too."
          description={profile.about}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aboutCards.map((card, i) => {
            // Fall back so an unmapped icon name can't crash the whole page.
            const Icon = icons[card.icon] ?? Sparkles;
            return (
              <Reveal key={card.id} delay={i * 0.06}>
                <Card className="h-full hover:border-ink/40 dark:hover:border-accent/50 transition-colors">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm border border-border text-accent">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                  <CardTitle className="mb-2">{card.title}</CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
