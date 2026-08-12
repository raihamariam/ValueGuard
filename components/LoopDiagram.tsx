const BEFORE = ["Survey", "Performance", "Salary", "Promotion", "Manager", "Exit"];
const AFTER = ["Listen", "Employee-stated friction", "Action", "Owner", "Completion", "Outcome"];

export function LoopDiagram() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-ink-600/60 bg-ink-850/40 p-6">
        <div className="text-xs font-semibold uppercase tracking-widest text-mist-400">
          Before ValueGuard
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {BEFORE.map((item) => (
            <span
              key={item}
              className="rounded-full border border-ink-600/60 px-3 py-1 text-xs text-mist-400"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="mt-6 text-center text-2xl font-semibold text-stop">?</div>
        <div className="mt-1 text-center text-xs text-mist-400">
          Actual employee friction stays unknown
        </div>
      </div>

      <div className="rounded-2xl border border-accent-teal/30 bg-accent-teal/5 p-6">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-teal">
          With ValueGuard
        </div>
        <div className="mt-4 flex flex-col gap-2">
          {AFTER.map((item, i) => (
            <div key={item} className="flex items-center gap-2">
              <span className="rounded-lg border border-accent-teal/30 bg-ink-900/60 px-3 py-1.5 text-xs font-medium text-mist-100">
                {item}
              </span>
              {i < AFTER.length - 1 && <span className="text-accent-teal">↓</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
