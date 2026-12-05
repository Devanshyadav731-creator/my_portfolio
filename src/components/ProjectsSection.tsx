import {
  CheckCircle2,
  ExternalLink,
  Flame,
  FolderGit2,
  Github,
  MessageSquareText,
} from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { TiltCard } from "@/components/ui/TiltCard";
import { Magnetic } from "@/components/ui/Magnetic";

function getProjectIcon(projectId: string) {
  if (projectId === "resolveiq") return MessageSquareText;
  if (projectId === "fire-detection") return Flame;
  return FolderGit2;
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const Icon = getProjectIcon(project.id);

  return (
    <Reveal delayMs={index * 110} className="h-full">
      <TiltCard>
        <Card
          accent={project.accent}
          className="group holographic-card relative flex h-full flex-col overflow-hidden p-7"
        >
          {/* Top subtle accent hairline */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r ${
              project.accent === "secondary"
                ? "from-accentPurple/50 via-ink/25 to-transparent"
                : "from-accentBlue/50 via-ink/25 to-transparent"
            }`}
          />

          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-transform duration-300 group-hover:scale-105 group-hover:border-ink/40">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-ink sm:text-2xl">
                  {project.title}
                </h3>
              </div>
            </div>
            <Badge variant="primary">{project.status}</Badge>
          </div>

          <p className="mt-4 text-sm font-medium text-ink">{project.tagline}</p>

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>

          {/* Architecture & Approach */}
          <div className="mt-5 space-y-2.5 border-t border-line pt-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Key Implementation Details
            </p>
            <ul className="space-y-2">
              {project.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-muted"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="neutral">
                {tech}
              </Badge>
            ))}
          </div>

          {/* Action links */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-ink bg-transparent px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-ink/10"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Repository
                </a>
              </Magnetic>
              {project.liveUrl ? (
                <Magnetic>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-on-ink transition-colors hover:bg-ink/90"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Magnetic>
              ) : null}
            </div>

            {project.isLinkPlaceholder ? (
              <span className="font-mono text-[11px] text-muted">
                Placeholder URL &middot; Update in portfolio.ts
              </span>
            ) : null}
          </div>
        </Card>
      </TiltCard>
    </Reveal>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Applied AI, NLP, and real-time systems."
          subtitle="Selected projects demonstrating natural language processing and real-time computer vision workflows."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {portfolioData.projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
