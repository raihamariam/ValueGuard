const VARIANTS = {
  historical: {
    label: "HISTORICAL",
    className: "border-accent-blue/40 text-accent-blue bg-accent-blue/5",
  },
  illustrative: {
    label: "ILLUSTRATIVE",
    className: "border-caution/40 text-caution bg-caution/5",
  },
  scenario: {
    label: "SCENARIO — NOT FORECAST",
    className: "border-accent-teal/40 text-accent-teal bg-accent-teal/5",
  },
  confidential: {
    label: "CONFIDENTIAL",
    className: "border-mist-300/30 text-mist-300 bg-mist-300/5",
  },
  human: {
    label: "HUMAN REVIEW",
    className: "border-go/40 text-go bg-go/5",
  },
} as const;

export type BadgeVariant = keyof typeof VARIANTS;

export function Badge({
  variant,
  label,
  className = "",
}: {
  variant: BadgeVariant;
  label?: string;
  className?: string;
}) {
  const v = VARIANTS[variant];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${v.className} ${className}`}
    >
      {label ?? v.label}
    </span>
  );
}
