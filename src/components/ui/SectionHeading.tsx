import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "items-start text-left";
  let wordIndex = 0;
  const titleContent = title.split(/(\s+)/).map((part, index) => {
    if (/^\s+$/.test(part)) return part;

    const delay = wordIndex * 45;
    wordIndex += 1;
    return (
      <span
        key={index}
        aria-hidden="true"
        className="heading-word"
        style={{ transitionDelay: `${delay}ms` }}
      >
        {part}
      </span>
    );
  });

  return (
    <Reveal className={`mb-12 flex max-w-2xl flex-col gap-3 ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accentBlue to-accentPurple" />
        {eyebrow}
      </span>
      <h2
        aria-label={title}
        className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
      >
        {titleContent}
      </h2>
      {subtitle ? (
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
