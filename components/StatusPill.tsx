type Tone = "go" | "caution" | "stop" | "neutral";

const TONE_MAP: Record<string, Tone> = {
  pass: "go",
  healthy: "go",
  "0": "go",
  "too early": "caution",
  pending: "caution",
  blocked: "stop",
  fail: "stop",
};

function toneFor(status: string): Tone {
  return TONE_MAP[status.toLowerCase()] ?? "neutral";
}

const TONE_STYLES: Record<Tone, string> = {
  go: "bg-go/10 text-go border-go/30",
  caution: "bg-caution/10 text-caution border-caution/30",
  stop: "bg-stop/10 text-stop border-stop/30",
  neutral: "bg-mist-300/10 text-mist-300 border-mist-300/25",
};

export function StatusPill({
  label,
  status,
  tone,
}: {
  label: string;
  status: string;
  tone?: Tone;
}) {
  const resolved = tone ?? toneFor(status);
  return (
    <div className="flex items-center justify-between border-b border-ink-700/60 py-3 last:border-b-0">
      <span className="text-sm text-mist-300">{label}</span>
      <span
        className={`rounded-md border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${TONE_STYLES[resolved]}`}
      >
        {status}
      </span>
    </div>
  );
}
