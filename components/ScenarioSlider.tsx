export function ScenarioSlider({
  label,
  min,
  max,
  valueLabel,
  percent,
}: {
  label: string;
  min: string;
  max: string;
  valueLabel: string;
  percent: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-mist-300">{label}</span>
        <span className="font-semibold tabular-nums text-accent-teal">{valueLabel}</span>
      </div>
      <div className="relative h-2 w-full rounded-full bg-ink-700/60">
        <div
          className="absolute h-2 rounded-full bg-accent-teal/50 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
        <div
          className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-accent-teal bg-ink-950 shadow transition-all duration-500"
          style={{ left: `calc(${percent}% - 8px)` }}
        />
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-mist-500">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
