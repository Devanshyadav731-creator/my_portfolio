"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, Terminal as TerminalIcon } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CodeRainBackground } from "@/components/ui/CodeRainBackground";

interface TerminalEntry {
  id: number;
  command: string;
  output: string;
  fullOutput: string;
}

export function DeveloperTerminal() {
  const [command, setCommand] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const nextIdRef = useRef(0);
  const intervalRef = useRef<number | null>(null);
  const activeOutputRef = useRef<{ id: number; text: string } | null>(null);

  const finishTyping = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    const activeOutput = activeOutputRef.current;
    if (activeOutput) {
      setEntries((current) =>
        current.map((entry) =>
          entry.id === activeOutput.id
            ? { ...entry, output: activeOutput.text }
            : entry
        )
      );
      activeOutputRef.current = null;
    }
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const updatePreference = () => {
      setPrefersReducedMotion(motionPreference.matches);
      if (motionPreference.matches) finishTyping();
    };

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () => {
      motionPreference.removeEventListener("change", updatePreference);
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [finishTyping]);

  const getOutput = (value: string) => {
    switch (value) {
      case "help":
        return [
          "Available commands:",
          "  help      Show the available commands",
          "  about     Read the About section",
          "  skills    List skills and developer tools",
          "  projects  List portfolio projects and repositories",
          "  contact   Navigate to the Contact section",
          "  clear     Clear the terminal",
        ].join("\n");
      case "about":
        return [
          ...portfolioData.about.paragraphs,
          "",
          ...portfolioData.about.highlights.map(
            (highlight) => `${highlight.title}: ${highlight.description}`
          ),
        ].join("\n\n");
      case "skills":
        return [
          ...portfolioData.skillCategories.map(
            (category) => `${category.title}: ${category.skills.join(", ")}`
          ),
          "",
          ...portfolioData.developerTools.map(
            (tool) => `${tool.name} — ${tool.role}`
          ),
        ].join("\n");
      case "projects":
        return portfolioData.projects
          .map(
            (project) =>
              `${project.title}\n${project.tagline}\n${project.githubUrl}`
          )
          .join("\n\n");
      case "contact":
        return "Navigating to the Contact section.";
      default:
        return `Command not found: ${value}. Type "help" to see available commands.`;
    }
  };

  const runCommand = (rawCommand: string) => {
    const value = rawCommand.trim().toLowerCase();
    if (!value) return;

    finishTyping();
    setCommand("");

    if (value === "clear") {
      setEntries([]);
      setAnnouncement("Terminal cleared.");
      return;
    }

    if (value === "contact") {
      document.getElementById("contact")?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }

    const fullOutput = getOutput(value);
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    const entry: TerminalEntry = {
      id,
      command: value,
      output: prefersReducedMotion ? fullOutput : "",
      fullOutput,
    };

    setEntries((current) => [...current, entry].slice(-5));
    setAnnouncement(`${value}\n${fullOutput}`);

    if (prefersReducedMotion || fullOutput.length === 0) return;

    let visibleLength = 0;
    activeOutputRef.current = { id, text: fullOutput };
    intervalRef.current = window.setInterval(() => {
      visibleLength = Math.min(visibleLength + 12, fullOutput.length);
      const visibleOutput = fullOutput.slice(0, visibleLength);
      setEntries((current) =>
        current.map((item) =>
          item.id === id ? { ...item, output: visibleOutput } : item
        )
      );

      if (visibleLength >= fullOutput.length) finishTyping();
    }, 24);
  };

  const suggestedCommands = [
    "help",
    "about",
    "skills",
    "projects",
    "contact",
    "clear",
  ];

  return (
    <section
      className="relative py-20 sm:py-24"
      aria-label="Interactive developer terminal"
    >
      <CodeRainBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Developer Terminal"
          title="Explore this portfolio from the command line."
          subtitle="Run a command to browse the information already available on this site."
        />

        <Reveal>
          <div className="dev-terminal mx-auto max-w-4xl overflow-hidden rounded-2xl">
            <div className="dev-terminal-header flex items-center justify-between border-b px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="dev-terminal-dot bg-red-400/80" />
                <span className="dev-terminal-dot bg-amber-300/80" />
                <span className="dev-terminal-dot bg-emerald-400/80" />
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-xs">
                <TerminalIcon className="h-3.5 w-3.5" aria-hidden="true" />
                devansh@portfolio
              </span>
              <span className="w-10" aria-hidden="true" />
            </div>

            <div className="dev-terminal-body p-4 sm:p-6">
              <div
                className="dev-terminal-output min-h-36 space-y-4 overflow-y-auto rounded-xl p-3 font-mono text-xs leading-relaxed sm:min-h-40 sm:p-4 sm:text-sm"
                aria-hidden="true"
              >
                {entries.length === 0 ? (
                  <p className="dev-terminal-muted">
                    Type <span className="dev-terminal-accent">help</span> or
                    choose a command below.
                    <span className="terminal-cursor ml-1 inline-block h-4 w-2 align-middle" />
                  </p>
                ) : (
                  entries.map((entry) => (
                    <div key={entry.id}>
                      <p className="dev-terminal-prompt">
                        <span className="dev-terminal-accent">$</span>{" "}
                        {entry.command}
                      </p>
                      <pre className="mt-1 whitespace-pre-wrap break-words">
                        {entry.output}
                        {entry.output.length < entry.fullOutput.length ? (
                          <span className="terminal-cursor ml-0.5 inline-block h-4 w-2 align-middle" />
                        ) : null}
                      </pre>
                    </div>
                  ))
                )}
              </div>
              <div className="sr-only" aria-live="polite" aria-atomic="true">
                {announcement}
              </div>

              <form
                className="mt-4 flex gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  runCommand(command);
                }}
              >
                <label className="sr-only" htmlFor="portfolio-terminal-command">
                  Terminal command
                </label>
                <span
                  className="dev-terminal-accent flex items-center pl-1 font-mono"
                  aria-hidden="true"
                >
                  $
                </span>
                <input
                  id="portfolio-terminal-command"
                  value={command}
                  onChange={(event) => setCommand(event.target.value)}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Type a command..."
                  className="dev-terminal-input min-w-0 flex-1 rounded-lg border px-3 py-2.5 font-mono text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-sky-400"
                />
                <button
                  type="submit"
                  className="fluid-button dev-terminal-run inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-semibold transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <span className="hidden sm:inline">Run</span>
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-4 flex flex-wrap gap-2">
                {suggestedCommands.map((suggestedCommand) => (
                  <button
                    key={suggestedCommand}
                    type="button"
                    onClick={() => runCommand(suggestedCommand)}
                    aria-label={`Run ${suggestedCommand} command`}
                    className="fluid-button dev-terminal-suggestion min-h-10 rounded-md border px-3 py-2 font-mono text-[11px] transition hover:border-sky-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:text-xs"
                  >
                    {suggestedCommand}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
