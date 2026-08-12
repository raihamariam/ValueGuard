"use client";

import { motion } from "framer-motion";
import { frictionBreakdown } from "@/data/illustrativeDemo";
import { Badge } from "./Badge";

export function FrictionBreakdown() {
  const max = Math.max(...frictionBreakdown.map((f) => f.value));

  return (
    <div className="rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6 md:p-8">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-mist-300">
          What employees are asking for
        </h3>
        <Badge variant="illustrative" label="Illustrative pilot responses" />
      </div>

      <div className="mt-6 space-y-3">
        {frictionBreakdown.map((row, i) => (
          <div key={row.label} className="flex items-center gap-3">
            <div className="w-40 shrink-0 text-sm text-mist-300">{row.label}</div>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-ink-700/60">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(row.value / max) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                className="h-full rounded-full bg-accent-blue"
              />
            </div>
            <div className="w-10 shrink-0 text-right text-sm font-semibold tabular-nums text-mist-100">
              {row.value}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
