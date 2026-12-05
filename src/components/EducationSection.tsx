import { GraduationCap, MapPin, BookOpen } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation in AI & Machine Learning."
          subtitle="Undergraduate engineering track focused on computer science fundamentals and intelligent systems."
        />

        <div className="relative space-y-6">
          {portfolioData.education.map((edu, idx) => (
            <Reveal key={edu.institution} delayMs={idx * 100}>
              <Card accent="primary" className="relative overflow-hidden p-7 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.04] blur-3xl"
                />

                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-bold text-ink sm:text-2xl">
                          {edu.degree}
                        </h3>
                        <Badge variant="primary">{edu.status}</Badge>
                      </div>
                      <p className="mt-1.5 text-base font-semibold text-ink">
                        {edu.specialization}
                      </p>
                      <p className="mt-2 text-sm font-medium text-muted sm:text-base">
                        {edu.institution}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted sm:text-sm">
                        <MapPin className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                        {edu.location}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                  {edu.description}
                </p>

                <div className="mt-6 border-t border-line pt-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
                    <BookOpen className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                    Core Study Areas
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <Badge key={area} variant="neutral">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
