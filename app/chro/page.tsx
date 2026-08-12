"use client";

import { ScreenChrome } from "@/components/ScreenChrome";
import { ExposureComparison } from "@/components/ExposureComparison";
import { FrictionBreakdown } from "@/components/FrictionBreakdown";
import { LoopDiagram } from "@/components/LoopDiagram";
import { StatusPill } from "@/components/StatusPill";
import { Badge } from "@/components/Badge";
import { programHealth } from "@/data/illustrativeDemo";

export default function ChroPage() {
  return (
    <ScreenChrome backHref="/day-90" backLabel="Day 90" eyebrow="CHRO control room" title="Patterns, not raw answers" wide>
      <div className="space-y-8">
        <ExposureComparison />

        <FrictionBreakdown />

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-mist-300">
            Ask, do not infer
          </h2>
          <LoopDiagram />
        </div>

        <div className="rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-mist-300">
              Program health
            </h2>
            <Badge variant="illustrative" />
          </div>
          <div className="mt-3">
            {programHealth.map((row) => (
              <StatusPill key={row.label} label={row.label} status={row.status} />
            ))}
          </div>
          <div className="mt-4 text-xs text-mist-500">
            Managers and CHRO see aggregates and action status appropriate to their role — never
            a raw employee response feed.
          </div>
        </div>

        <div className="rounded-2xl border border-caution/30 bg-caution/5 p-6 text-center">
          <div className="text-sm font-semibold uppercase tracking-widest text-caution">
            Status: Continue pilot — do not scale yet
          </div>
        </div>
      </div>
    </ScreenChrome>
  );
}
