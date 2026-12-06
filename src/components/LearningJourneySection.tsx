"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Award,
  Code2,
  Cpu,
  FolderGit2,
  Layers,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface JourneyMilestone {
  id: string;
  title: string;
  description: string;
  detail?: string;
  Icon: LucideIcon;
}

const languageSkills = portfolioData.skillCategories
  .filter((category) => category.id === "languages")
  .flatMap((category) => category.skills);
const coreConcepts = portfolioData.skillCategories
  .filter((category) => category.id === "core-concepts")
  .flatMap((category) => category.skills);
const aiHighlight = portfolioData.about.highlights.find(
  (highlight) => highlight.title === "AI & Machine Learning"
);
const cs50Certificate = portfolioData.certificates.find(
  (certificate) => certificate.id === "cs50-python"
);
const promptWars = portfolioData.hackathonsAndAchievements.find(
  (achievement) => achievement.id === "promptwars-devlinkhub"
);

const milestones: JourneyMilestone[] = [
  {
    id: "programming-foundations",
    title: "Programming foundations",
    description: languageSkills.join(" and "),
    detail: "Programming languages listed in my current skills.",
    Icon: Code2,
  },
  {
    id: "core-concepts",
    title: "Core concepts",
    description: coreConcepts.join(", "),
    detail: "Foundational concepts in my current skill set.",
    Icon: Layers,
  },
  {
    id: "practical-projects",
    title: "Building practical projects",
    description: portfolioData.projects
      .map((project) => `${project.title} — ${project.tagline}`)
      .join("\n"),
    Icon: FolderGit2,
  },
  ...(aiHighlight
    ? [
        {
          id: "ai-machine-learning",
          title: aiHighlight.title,
          description: aiHighlight.description,
          detail: portfolioData.profile.degreeLine,
          Icon: Cpu,
        },
      ]
    : []),
  ...(cs50Certificate
    ? [
        {
          id: cs50Certificate.id,
          title: cs50Certificate.title,
          description: cs50Certificate.organization,
          detail: cs50Certificate.date,
          Icon: Award,
        },
      ]
    : []),
  ...(promptWars
    ? [
        {
          id: promptWars.id,
          title: promptWars.title,
          description: promptWars.summary,
          detail: `${promptWars.status} · ${promptWars.timeframe}`,
          Icon: Sparkles,
        },
      ]
    : []),
];

export function LearningJourneySection() {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isInView, setIsInView] = useState(false);
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (
      motionPreference.matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setActiveIndex(milestones.length - 1);
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === journeyRef.current) {
            setIsInView(entry.isIntersecting);
            return;
          }
          if (!entry.isIntersecting) return;
          const index = Number(
            (entry.target as HTMLLIElement).dataset.milestoneIndex
          );
          if (!Number.isNaN(index)) {
            setActiveIndex((current) => Math.max(current, index));
          }
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -18% 0px",
      }
    );

    if (journeyRef.current) observer.observe(journeyRef.current);
    itemRefs.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    const handleMotionPreferenceChange = () => {
      if (motionPreference.matches) {
        setActiveIndex(milestones.length - 1);
        observer.disconnect();
      }
    };
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange
      );
    };
  }, []);

  const progress =
    milestones.length > 1
      ? Math.max(0, (activeIndex / (milestones.length - 1)) * 100)
      : activeIndex >= 0
        ? 100
        : 0;

  return (
    <section
      id="learning-journey"
      className="relative py-24 sm:py-28"
      aria-label="Learning journey"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning Journey"
          title="Building a foundation, one milestone at a time."
          subtitle="A snapshot of the skills, projects, and participation already represented in my portfolio."
        />

        <div
          ref={journeyRef}
          className="learning-journey relative mx-auto max-w-3xl"
          data-in-view={isInView}
          style={{ "--journey-progress": `${progress}%` } as CSSProperties}
        >
          <span className="journey-track" aria-hidden="true">
            <span className="journey-track-fill" />
          </span>
          <ol className="relative space-y-5">
            {milestones.map(
              ({ id, title, description, detail, Icon }, index) => (
                <li
                  key={id}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  data-milestone-index={index}
                  data-active={index <= activeIndex ? "true" : undefined}
                  data-current={index === activeIndex ? "true" : undefined}
                  className="journey-item relative pl-10 sm:pl-12"
                >
                  <span className="journey-marker" aria-hidden="true">
                    <span />
                  </span>
                  <div className="journey-card rounded-2xl border border-line bg-card p-5 shadow-glow sm:p-6">
                    <div className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold text-ink sm:text-lg">
                          {title}
                        </h3>
                        {detail ? (
                          <p className="mt-1 font-mono text-[11px] text-muted sm:text-xs">
                            {detail}
                          </p>
                        ) : null}
                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">
                          {description}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              )
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}
