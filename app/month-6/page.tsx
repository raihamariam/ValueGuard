"use client";

import { useState } from "react";
import { ScreenChrome } from "@/components/ScreenChrome";
import { Badge } from "@/components/Badge";
import { DecisionButton } from "@/components/DecisionButton";

export default function Month6Page() {
  const [note, setNote] = useState(false);

  return (
    <ScreenChrome backHref="/scale-gate" backLabel="Decision gate" eyebrow="21 February 2027 · Month 6" title="How success would be measured">
      <div className="mb-6">
        <Badge variant="illustrative" label="Illustrative evaluation frame" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PlaceholderCard label="Control group — voluntary retention" value="X%" />
        <PlaceholderCard label="Offer group — voluntary retention" value="Y%" />
        <PlaceholderCard label="Difference" value="+Z pp" />
        <PlaceholderCard label="95% confidence interval" value="[ … ]" />
      </div>

      <div className="mt-8 rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6">
        <div className="text-xs font-semibold uppercase tracking-widest text-mist-300">
          Finance verified
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <PlaceholderCard label="Avoided backfills" value="X" compact />
          <PlaceholderCard label="Avoided agency invoices" value="X" compact />
          <PlaceholderCard label="Realised net value" value="$X" compact />
        </div>
      </div>

      <p className="mt-6 max-w-xl text-xs text-mist-500">
        These fields are deliberately blank. The point of this screen is to show the measurement
        contract NovaCorp would use — not to pre-write an outcome.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <DecisionButton label="STOP" tone="stop" onClick={() => setNote(true)} />
        <DecisionButton label="ADAPT" tone="caution" onClick={() => setNote(true)} />
        <DecisionButton label="SCALE" tone="primary" onClick={() => setNote(true)} />
      </div>

      {note && (
        <div className="mt-6 rounded-xl border border-ink-600/60 bg-ink-850/60 p-4 text-sm text-mist-300">
          This decision is not ready to be made from this prototype. It would be made once
          Finance and People Analytics verify real 6-month retention and value evidence.
        </div>
      )}
    </ScreenChrome>
  );
}

function PlaceholderCard({
  label,
  value,
  compact,
}: {
  label: string;
  value: string;
  compact?: boolean;
}) {
  return (
    <div className="rounded-xl border border-ink-600/60 bg-ink-900/50 p-5">
      <div className={`${compact ? "text-2xl" : "text-3xl"} font-semibold text-mist-500`}>
        {value}
      </div>
      <div className="mt-1 text-xs text-mist-400">{label}</div>
    </div>
  );
}
