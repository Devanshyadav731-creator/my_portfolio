import { Award, Calendar, MapPin, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function HackathonsSection() {
  const items = portfolioData.hackathonsAndAchievements;
  const isSingleItem = items.length === 1;

  return (
    <section id="hackathons" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hackathons & Achievements"
          title="Hackathon participation & hands-on building."
          subtitle="Events where I collaborate and build practical AI-focused solutions."
        />

        <div
          className={
            isSingleItem ? "max-w-3xl" : "grid gap-6 md:grid-cols-2"
          }
        >
          {items.map((item, idx) => {
            const isHackathon = item.category === "Hackathon";
            const Icon = isHackathon ? Sparkles : Award;

            return (
              <Reveal key={item.id} delayMs={idx * 90}>
                <Card
                  accent={isHackathon ? "primary" : "secondary"}
                  className="relative flex h-full flex-col overflow-hidden p-7 sm:p-8"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-white/[0.04] blur-3xl"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider text-muted">
                          {item.category}
                        </span>
                        <h3 className="text-xl font-bold text-ink sm:text-2xl">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {item.status ? (
                      <Badge variant="primary">{item.status}</Badge>
                    ) : null}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar
                        className="h-4 w-4 text-ink"
                        aria-hidden="true"
                      />
                      <span>{item.timeframe}</span>
                    </span>

                    {item.location ? (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="h-4 w-4 text-ink"
                          aria-hidden="true"
                        />
                        <span>{item.location}</span>
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    <span className="font-medium text-ink">
                      Event focus:
                    </span>{" "}
                    {item.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="neutral">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
