"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScreenChrome } from "@/components/ScreenChrome";
import { DecisionButton } from "@/components/DecisionButton";

const CONDITIONS = [
  "Scarce / specialist capability",
  "Genuine urgency",
  "Direct search failed",
  "Measured service value",
];

const EVIDENCE = ["Actual invoice", "Complexity", "Speed", "Quality", "Retention"];

export default function AgencyPage() {
  const [decision, setDecision] = useState<"approved" | "direct" | null>(null);

  return (
    <ScreenChrome backHref="/day-90" backLabel="Day 90" eyebrow="Agency value gate" title="A second, independent lever">
      <AnimatePresence mode="wait">
        {!decision ? (
          <motion.div
            key="gate"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <div className="rounded-2xl border border-accent-teal/30 bg-accent-teal/5 p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-accent-teal">
                Default
              </div>
              <div className="mt-1 text-lg font-medium text-mist-50">Direct / referral sourcing</div>
            </div>

            <div className="mt-6 rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-mist-400">
                Agency exception allowed when
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-mist-200 sm:grid-cols-2">
                {CONDITIONS.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <span className="text-go">✓</span> {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-mist-400">
                Required evidence
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-mist-300">
                {EVIDENCE.map((e, i) => (
                  <span key={e} className="flex items-center gap-2">
                    {e}
                    {i < EVIDENCE.length - 1 && <span className="text-mist-600">·</span>}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 text-xs text-mist-500">
              This is not a ban on agencies. The purpose is to require evidence for the premium
              paid above direct sourcing.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <DecisionButton
                label="Approve exception"
                sublabel="Evidence attached to requisition"
                tone="caution"
                onClick={() => setDecision("approved")}
                className="min-w-[220px]"
              />
              <DecisionButton
                label="Return to direct"
                sublabel="Default sourcing path"
                tone="go"
                onClick={() => setDecision("direct")}
                className="min-w-[220px]"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-ink-600/60 bg-ink-850/60 p-8"
          >
            <div className="text-lg font-semibold text-mist-50">
              {decision === "approved"
                ? "Exception logged with evidence."
                : "Direct / referral sourcing confirmed."}
            </div>
            <p className="mt-3 max-w-md text-sm text-mist-300">
              {decision === "approved"
                ? "The requisition proceeds to agency sourcing with the required evidence attached for post-hire service-value review."
                : "No agency premium incurred for this requisition."}
            </p>
            <button
              onClick={() => setDecision(null)}
              className="mt-6 rounded-full border border-ink-600/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-mist-300 hover:border-accent-teal/40 hover:text-accent-teal"
            >
              Reset gate
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenChrome>
  );
}
