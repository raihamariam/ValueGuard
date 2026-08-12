"use client";

type Tone = "neutral" | "go" | "stop" | "caution" | "primary";

const TONE_STYLES: Record<Tone, string> = {
  neutral:
    "border-ink-600/70 bg-ink-850/60 text-mist-100 hover:border-mist-300/50 hover:bg-ink-800",
  go: "border-go/40 bg-go/10 text-go hover:bg-go/15",
  stop: "border-stop/40 bg-stop/10 text-stop hover:bg-stop/15",
  caution: "border-caution/40 bg-caution/10 text-caution hover:bg-caution/15",
  primary:
    "border-accent-teal/50 bg-accent-teal/10 text-accent-teal hover:bg-accent-teal/20",
};

export function DecisionButton({
  label,
  sublabel,
  tone = "neutral",
  onClick,
  disabled,
  className = "",
}: {
  label: string;
  sublabel?: string;
  tone?: Tone;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`min-h-[44px] rounded-xl border px-6 py-4 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${TONE_STYLES[tone]} ${className}`}
    >
      <div className="text-base font-semibold tracking-wide">{label}</div>
      {sublabel && <div className="mt-1 text-xs opacity-80">{sublabel}</div>}
    </button>
  );
}
