import type { AccentTone } from "@/data/portfolio";

interface BadgeProps {
  children: React.ReactNode;
  variant?: AccentTone | "neutral";
  className?: string;
}

const variantClasses: Record<AccentTone | "neutral", string> = {
  primary: "border-white/25 bg-white/10 text-ink",
  secondary: "border-line bg-surface text-ink",
  neutral: "border-line bg-surface text-muted",
};

export function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
