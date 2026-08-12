import { Badge, BadgeVariant } from "./Badge";

export function MetricCard({
  value,
  label,
  sublabel,
  badge,
  size = "md",
  className = "",
}: {
  value: string;
  label: string;
  sublabel?: string;
  badge?: BadgeVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const valueSize =
    size === "lg" ? "text-6xl md:text-7xl" : size === "md" ? "text-4xl md:text-5xl" : "text-3xl";

  return (
    <div
      className={`rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6 backdrop-blur-sm ${className}`}
    >
      {badge && <Badge variant={badge} className="mb-3" />}
      <div className={`${valueSize} font-semibold tabular-nums tracking-tight text-mist-50`}>
        {value}
      </div>
      <div className="mt-2 text-sm font-medium text-mist-300">{label}</div>
      {sublabel && <div className="mt-1 text-xs text-mist-400">{sublabel}</div>}
    </div>
  );
}
