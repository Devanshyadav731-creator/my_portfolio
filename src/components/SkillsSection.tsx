"use client";

import { useState } from "react";
import { Code, GitBranch, Github, Layers, Wrench } from "lucide-react";
import { portfolioData, type SkillCategory, type ToolItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const categoryIcons: Record<SkillCategory["icon"], typeof Code> = {
  code: Code,
  layers: Layers,
};

function VsCodeIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 3.5L21 5.75V18.25L16.5 20.5L7.5 12L16.5 3.5Z" />
      <path d="M16.5 3.5V20.5" />
      <path d="M3 8.5L7.5 12L3 15.5L5.25 17.25L10.5 12L5.25 6.75L3 8.5Z" />
    </svg>
  );
}

function renderToolIcon(icon: ToolItem["icon"]) {
  if (icon === "vscode") {
    return <VsCodeIcon className="h-5 w-5" />;
  }
  if (icon === "git") {
    return <GitBranch className="h-5 w-5" aria-hidden="true" />;
  }
  return <Github className="h-5 w-5" aria-hidden="true" />;
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? portfolioData.skillCategories
      : portfolioData.skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, core concepts, and developer tools."
          subtitle="Focused foundations in programming languages, object-oriented design, and everyday engineering tooling."
        />

        {/* Category filter pills */}
        <Reveal className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`fluid-button rounded-xl border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              selectedCategory === "all"
                ? "border-ink bg-ink text-on-ink"
                : "border-line bg-surface text-muted hover:border-ink/40 hover:text-ink"
            }`}
          >
            All Skills
          </button>
          {portfolioData.skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`fluid-button rounded-xl border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                selectedCategory === category.id
                  ? "border-ink bg-ink text-on-ink"
                  : "border-line bg-surface text-muted hover:border-ink/40 hover:text-ink"
              }`}
            >
              {category.title}
            </button>
          ))}
        </Reveal>

        {/* Core Skills cards grid */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1 ? "max-w-xl" : "md:grid-cols-2"
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.icon];

            return (
              <Reveal key={category.id} delayMs={idx * 80} className="h-full">
                <Card accent={category.accent} className="flex h-full flex-col">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="primary"
                        className="px-4 py-2 text-xs sm:text-sm"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* Dedicated Developer Tools subsection */}
        <div id="tools" className="mt-14 scroll-mt-24">
          <Reveal className="mb-6 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink">
              <Wrench className="h-4 w-4 text-accentBlue" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-ink sm:text-2xl">
                Developer Tools
              </h3>
              <p className="text-sm text-muted">
                Tools I use daily for development, version control, and collaboration.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.developerTools.map((tool, idx) => (
              <Reveal key={tool.id} delayMs={idx * 80} className="h-full">
                <Card
                  accent={idx % 2 === 0 ? "primary" : "secondary"}
                  className="group flex h-full flex-col p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors group-hover:border-ink/40">
                      {renderToolIcon(tool.icon)}
                    </div>
                    <Badge variant="neutral">{tool.role}</Badge>
                  </div>

                  <h4 className="mt-5 text-lg font-semibold text-ink">
                    {tool.name}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {tool.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
