import { Code2, Cpu, Sparkles } from "lucide-react";
import { portfolioData, type AboutHighlight } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";

const highlightIcons: Record<AboutHighlight["icon"], typeof Cpu> = {
  cpu: Cpu,
  code2: Code2,
  sparkles: Sparkles,
};

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative column */}
          <Reveal className="lg:col-span-6">
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Highlight cards column */}
          <div className="grid gap-4 lg:col-span-6">
            {about.highlights.map((item, idx) => {
              const Icon = highlightIcons[item.icon];

              return (
                <Reveal key={item.title} delayMs={idx * 90}>
                  <Card accent={item.accent} className="flex items-start gap-4 p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
