"use client";

import { motion } from "framer-motion";
import { historicalEvidence } from "@/data/historicalEvidence";
import { Badge } from "./Badge";

export function ExposureComparison() {
  const { hipoWorkforceShare, hipoExposureShare, hipoExposure } = historicalEvidence;

  return (
    <div className="rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6 md:p-8">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-mist-300">
          Where is historical value concentrated?
        </h3>
        <Badge variant="historical" />
      </div>

      <div className="mt-8 space-y-6">
        <BarRow label="Formal HiPos — share of workforce" value={hipoWorkforceShare} color="bg-mist-400" />
        <BarRow
          label="Formal HiPos — share of regrettable exposure"
          value={hipoExposureShare}
          color="bg-accent-teal"
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 border-t border-ink-700/60 pt-6 sm:grid-cols-3">
        <Stat value={`${hipoWorkforceShare}%`} label="of workforce" />
        <Stat value={`${hipoExposureShare}%`} label="of regrettable exposure" accent />
        <Stat value={`$${hipoExposure}M`} label="historical exposure proxy" />
      </div>

      <p className="mt-6 text-sm leading-relaxed text-mist-400">
        The smallest stable population carries roughly half of historical regrettable
        replacement-cost exposure. This is concentration, not causation — designation timing is
        unavailable and regret is assigned only after exit.
      </p>
    </div>
  );
}

function BarRow({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between text-sm">
        <span className="text-mist-300">{label}</span>
        <span className="font-semibold tabular-nums text-mist-50">{value}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-ink-700/60">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}

function Stat({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <div>
      <div
        className={`text-3xl font-semibold tabular-nums tracking-tight ${
          accent ? "text-accent-teal" : "text-mist-50"
        }`}
      >
        {value}
      </div>
      <div className="mt-1 text-xs text-mist-400">{label}</div>
    </div>
  );
}
