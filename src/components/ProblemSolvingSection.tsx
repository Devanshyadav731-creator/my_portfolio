import { ArrowUpRight } from "lucide-react";
import { portfolioData, type ProblemSolvingProfile } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";

function LeetCodeLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

function HackerRankLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 10.885 0 12S13.287 24 12 24s-9.75-4.885-10.395-6c-.641-1.115-.641-10.885 0-12C2.25 4.886 10.715 0 12 0zm2.295 6.799c-.141 0-.258.115-.258.258v3.875H9.963V6.908h.701c.141 0 .254-.115.254-.258 0-.094-.049-.176-.123-.221L9.223 4.855a.256.256 0 0 0-.363 0L7.287 6.429a.255.255 0 0 0 .181.436h.696v10.077c0 .143.116.258.258.258h1.283c.141 0 .258-.115.258-.258v-4.011h4.074v4.161h-.699a.257.257 0 0 0-.181.439l1.572 1.573a.256.256 0 0 0 .363 0l1.572-1.573a.255.255 0 0 0-.181-.439h-.697V7.057a.257.257 0 0 0-.257-.258h-1.23z" />
    </svg>
  );
}

function GitHubLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function PlatformIcon({ platform }: { platform: ProblemSolvingProfile["platform"] }) {
  if (platform === "LeetCode") return <LeetCodeLogo className="h-6 w-6" />;
  if (platform === "HackerRank") return <HackerRankLogo className="h-6 w-6" />;
  return <GitHubLogo className="h-6 w-6" />;
}

export function ProblemSolvingSection() {
  return (
    <section id="problem-solving" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Practice & Repositories"
          title="Problem-Solving"
          subtitle="Platforms where I practice coding fundamentals, algorithmic thinking, and open code hosting."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.problemSolvingProfiles.map((profile, idx) => (
            <Reveal key={profile.id} delayMs={idx * 90} className="h-full">
              <Card
                accent={idx % 2 === 0 ? "primary" : "secondary"}
                className="group relative flex h-full flex-col overflow-hidden p-7"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-accentBlue/40 via-white/30 to-accentPurple/40 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-all duration-300 group-hover:scale-105 group-hover:border-white/40">
                    <PlatformIcon platform={profile.platform} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-ink">
                      {profile.platform}
                    </h3>
                    <p className="truncate font-mono text-xs text-muted sm:text-sm">
                      @{profile.username}
                    </p>
                  </div>
                </div>

                <p className="mb-6 mt-5 text-sm leading-relaxed text-muted">
                  {profile.description}
                </p>

                <div className="mt-auto border-t border-line pt-5">
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-neutral-200"
                  >
                    Visit Profile
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
