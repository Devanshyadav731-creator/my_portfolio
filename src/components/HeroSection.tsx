import {
  ArrowRight,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { TypingText } from "@/components/ui/TypingText";
import { Magnetic } from "@/components/ui/Magnetic";
import { HeroAtmosphere } from "@/components/ui/HeroAtmosphere";
import { NeuralNetworkBackground } from "@/components/ui/NeuralNetworkBackground";

export function HeroSection() {
  const { profile, socials } = portfolioData;
  const github = socials.find((s) => s.platform === "github");
  const linkedin = socials.find((s) => s.platform === "linkedin");
  const nameWords = profile.name.split(/\s+/);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20 sm:pt-28"
    >
      <NeuralNetworkBackground />
      <HeroAtmosphere />
      {/* Subtle grid & restrained blue/purple ambient accents */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 z-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-accentBlue/[0.08] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-accentPurple/[0.08] blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column: primary introduction */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink shadow-glow">
              <Sparkles
                className="h-3.5 w-3.5 text-accentPurple"
                aria-hidden="true"
              />
              <span>{profile.role}</span>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <h1
              aria-label={`Hi, I'm ${profile.name}`}
              className="mt-6 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              <span
                aria-hidden="true"
                className="heading-word"
                style={{ transitionDelay: "0ms" }}
              >
                Hi, I&apos;m
              </span>{" "}
              {nameWords.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                >
                  <span
                    aria-hidden="true"
                    className="heading-word bg-gradient-to-r from-ink via-muted to-ink bg-clip-text text-transparent"
                    style={{ transitionDelay: `${(index + 1) * 45}ms` }}
                  >
                    {word}
                  </span>
                  {index < nameWords.length - 1 ? " " : null}
                </span>
              ))}
            </h1>
          </Reveal>

          <Reveal delayMs={140}>
            <p className="mt-4 text-xl font-medium text-ink sm:text-2xl">
              {profile.heroHeadline}
            </p>
            <TypingText />
          </Reveal>

          <Reveal delayMs={200}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.heroIntro}
            </p>
          </Reveal>

          <Reveal delayMs={260}>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-ink" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>
          </Reveal>

          <Reveal delayMs={320}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-on-ink shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink/90"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-ink bg-transparent px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink/10"
                >
                  Contact Me
                </a>
              </Magnetic>

              <div className="flex items-center gap-2 sm:ml-2">
                {github ? (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile placeholder"
                    title="Update your GitHub URL in src/data/portfolio.ts"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-muted transition-all hover:border-ink/60 hover:text-ink"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {linkedin ? (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile placeholder"
                    title="Update your LinkedIn URL in src/data/portfolio.ts"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-muted transition-all hover:border-ink/60 hover:text-ink"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right column: Circular profile photo area */}
        <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-5">
          <Reveal delayMs={180} className="flex flex-col items-center">
            <div className="relative flex items-center justify-center">
              {/* Subtle blue/purple halo behind circular frame */}
              <div
                aria-hidden="true"
                className="animate-pulse-soft absolute -inset-3 rounded-full bg-gradient-to-tr from-accentBlue/25 via-ink/10 to-accentPurple/25 blur-2xl"
              />

              {/* Circular photo container */}
              <div className="animate-float relative h-52 w-52 rounded-full bg-gradient-to-tr from-accentBlue/50 via-ink/30 to-accentPurple/50 p-[2px] shadow-glow-strong sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                <div className="group/avatar h-full w-full overflow-hidden rounded-full border border-white/30 bg-black shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] transition-[border-color,box-shadow] duration-300 hover:border-white/55 hover:shadow-[0_0_26px_rgba(226,232,240,0.2)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={profile.avatarUrl}
                    alt={profile.avatarAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover/avatar:scale-[1.04]"
                  />
                </div>
              </div>
            </div>

            {/* Clean academic badge beneath avatar */}
            <div className="mt-6 flex flex-col items-center gap-1.5 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-xs font-medium text-ink">
                <GraduationCap
                  className="h-3.5 w-3.5 text-accentBlue"
                  aria-hidden="true"
                />
                <span>{profile.institution}</span>
              </div>
              {profile.isAvatarPlaceholder ? (
                <p className="font-mono text-[11px] text-muted">
                  Photo placeholder &middot; Replace in{" "}
                  <span className="text-ink">public/images/</span>
                </p>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
