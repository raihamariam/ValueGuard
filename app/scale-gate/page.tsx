"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScreenChrome } from "@/components/ScreenChrome";
import { StatusPill } from "@/components/StatusPill";
import { DecisionButton } from "@/components/DecisionButton";

type View = "gate" | "evaluating" | "blocked" | "stop" | "adapt";

const GATE_ROWS: { label: string; status: string }[] = [
  { label: "Program integrity", status: "Pass" },
  { label: "Privacy", status: "Pass" },
  { label: "Fairness", status: "Pass" },
  { label: "Action fidelity", status: "Pass" },
  { label: "Retention evidence", status: "Too early" },
  { label: "Realized value", status: "Too early" },
];

export default function ScaleGatePage() {
  const [view, setView] = useState<View>("gate");

  function clickScale() {
    setView("evaluating");
    setTimeout(() => setView("blocked"), 700);
  }

  return (
    <ScreenChrome backHref="/day-90" backLabel="Day 90" eyebrow="Day 90 decision gate" title={view === "gate" ? "Earn the right to scale" : ""}>
      <AnimatePresence mode="wait">
        {view === "gate" && (
          <motion.div
            key="gate"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6">
              {GATE_ROWS.map((row) => (
                <StatusPill key={row.label} label={row.label} status={row.status} />
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <DecisionButton
                label="STOP"
                sublabel="Pause the pilot"
                tone="stop"
                onClick={() => setView("stop")}
              />
              <DecisionButton
                label="ADAPT"
                sublabel="Adjust and continue"
                tone="caution"
                onClick={() => setView("adapt")}
              />
              <DecisionButton
                label="SCALE"
                sublabel="Expand beyond the pilot"
                tone="primary"
                onClick={clickScale}
              />
            </div>
          </motion.div>
        )}

        {view === "evaluating" && (
          <motion.div
            key="evaluating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex h-[40vh] items-center justify-center"
          >
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="text-sm font-semibold uppercase tracking-widest text-mist-400"
            >
              Checking evidence gate…
            </motion.div>
          </motion.div>
        )}

        {view === "blocked" && (
          <motion.div
            key="blocked"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-stop/40 bg-stop/5 p-8 text-center"
          >
            <div className="text-3xl font-bold tracking-tight text-stop md:text-4xl">
              SCALE BLOCKED
            </div>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-mist-200">
              Insufficient outcome evidence.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-mist-300">
              Day 90 proves safe and faithful operation. It does not prove annual savings.
            </p>

            <div className="mx-auto mt-6 max-w-sm rounded-xl border border-ink-600/60 bg-ink-900/60 p-4 text-left text-sm text-mist-300">
              <div className="text-xs font-semibold uppercase tracking-widest text-mist-400">
                Next evidence gate
              </div>
              <div className="mt-1 text-mist-100">6-month retention + finance-verified value</div>
            </div>

            <div className="mx-auto mt-6 max-w-sm space-y-2 text-left text-sm text-mist-300">
              <div className="text-xs font-semibold uppercase tracking-widest text-mist-400">
                Scale requires
              </div>
              <div className="flex items-center gap-2">
                <span className="text-go">✓</span> Implementation integrity
              </div>
              <div className="flex items-center gap-2">
                <span className="text-go">✓</span> Trust and fairness
              </div>
              <div className="flex items-center gap-2">
                <span className="text-go">✓</span> Positive measured retention effect
              </div>
              <div className="flex items-center gap-2">
                <span className="text-go">✓</span> Finance-verified value
              </div>
            </div>

            <button
              onClick={() => setView("gate")}
              className="mt-8 min-h-[44px] rounded-full border border-accent-teal/50 bg-accent-teal/10 px-8 py-3 text-sm font-semibold uppercase tracking-widest text-accent-teal transition hover:bg-accent-teal/20"
            >
              Continue pilot
            </button>
          </motion.div>
        )}

        {(view === "stop" || view === "adapt") && (
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border border-ink-600/60 bg-ink-850/60 p-8"
          >
            <div className="text-lg font-semibold text-mist-50">
              {view === "stop" ? "STOP means" : "ADAPT means"}
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-mist-300">
              {view === "stop"
                ? "Pause the pilot immediately. Stop conditions include privacy breach, retaliation or coercion, material unexplained disparity, purpose expansion, budget breach, or service degradation."
                : "Keep the controlled pilot running but adjust scope, eligibility, or action menu based on what Day 90 has shown, without claiming annual savings."}
            </p>
            <button
              onClick={() => setView("gate")}
              className="mt-6 rounded-full border border-ink-600/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-mist-300 hover:border-accent-teal/40 hover:text-accent-teal"
            >
              Back to decision gate
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenChrome>
  );
}
