import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const github = portfolioData.socials.find((s) => s.platform === "github");
  const linkedin = portfolioData.socials.find((s) => s.platform === "linkedin");
  const email = portfolioData.socials.find((s) => s.platform === "email");

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-ink">
            {portfolioData.profile.name}
          </p>
          <p className="mt-1 text-xs text-muted">
            {portfolioData.profile.degreeLine} &middot;{" "}
            {portfolioData.profile.institution}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {github ? (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-card text-muted transition-colors hover:border-white/50 hover:text-ink"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
          {linkedin ? (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-card text-muted transition-colors hover:border-white/50 hover:text-ink"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
          {email ? (
            <a
              href={email.href}
              aria-label="Send email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-card text-muted transition-colors hover:border-white/50 hover:text-ink"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-xl border border-ink bg-transparent px-3 text-xs font-medium text-ink transition-colors hover:bg-white/10"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
