import type { AccentTone } from "@/data/portfolio";

interface CardProps {
  children: React.ReactNode;
  accent?: AccentTone;
  dashed?: boolean;
  className?: string;
}

export function Card({
  children,
  accent = "primary",
  dashed = false,
  className = "",
}: CardProps) {
  const hoverAccent =
    accent === "secondary"
      ? "hover:border-ink/30 hover:-translate-y-0.5 hover:shadow-glow"
      : "hover:border-ink/40 hover:-translate-y-0.5 hover:shadow-glow-strong";

  const borderStyle = dashed
    ? "border-dashed border-line"
    : "border-line";

  return (
    <div
      className={`glass-card rounded-2xl border p-6 transition-all duration-300 ${borderStyle} ${hoverAccent} ${className}`}
    >
      {children}
    </div>
  );
}
