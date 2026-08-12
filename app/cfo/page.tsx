"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScreenChrome } from "@/components/ScreenChrome";
import { Badge } from "@/components/Badge";
import { ScenarioSlider } from "@/components/ScenarioSlider";
import { MetricCard } from "@/components/MetricCard";
import { scenarios, scenarioOrder, ScenarioKey } from "@/data/scenarios";
import { formatMillionsFixed } from "@/lib/financialScenario";

const RETENTION_MIN = 5;
const RETENTION_MAX = 15;
const AGENCY_MIN = 0;
const AGENCY_MAX = 50;
const COST_MIN = 0.25;
const COST_MAX = 0.75;

function pct(value: number, min: number, max: number) {
  return ((value - min) / (max - min)) * 100;
}

export default function CfoPage() {
  const [active, setActive] = useState<ScenarioKey>("base");
  const s = scenarios[active];

  const retentionValue = parseFloat(s.retentionCaptureLabel);
  const agencyValue = parseFloat(s.agencyCaptureLabel);

  return (
    <ScreenChrome backHref="/day-90" backLabel="Day 90" eyebrow="CFO scenario lab" wide>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-mist-50 md:text-4xl">
          Scenario, not forecast
        </h1>
        <Badge variant="scenario" />
      </div>
      <p className="mt-3 max-w-2xl text-sm text-mist-400">
        Move between presets to see how retention capture, agency premium reduction, and pilot
        investment change the decision economics. Values are validated scenario assumptions, not
        a mathematically continuous calculator.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {scenarioOrder.map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`min-h-[44px] rounded-full border px-6 py-3 text-sm font-semibold uppercase tracking-widest transition ${
              active === key
                ? "border-accent-teal/60 bg-accent-teal/15 text-accent-teal"
                : "border-ink-600/60 bg-ink-850/60 text-mist-300 hover:border-mist-300/40"
            }`}
          >
            {scenarios[key].label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6 space-y-6">
          <ScenarioSlider
            label="HiPo historical exposure captured"
            min="5%"
            max="15%"
            valueLabel={s.retentionCaptureLabel}
            percent={pct(retentionValue, RETENTION_MIN, RETENTION_MAX)}
          />
          <ScenarioSlider
            label="Agency premium reduction"
            min="0%"
            max="50%"
            valueLabel={s.agencyCaptureLabel}
            percent={pct(agencyValue, AGENCY_MIN, AGENCY_MAX)}
          />
          <ScenarioSlider
            label="Pilot investment"
            min="$250k"
            max="$750k"
            valueLabel={`$${Math.round(s.cost * 1000)}k`}
            percent={pct(s.cost, COST_MIN, COST_MAX)}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-2 gap-3"
          >
            <MetricCard value={formatMillionsFixed(s.retention)} label="Retention value" size="sm" />
            <MetricCard value={formatMillionsFixed(s.agency)} label="Agency value" size="sm" />
            <MetricCard value={formatMillionsFixed(s.gross)} label="Gross value" size="sm" />
            <MetricCard value={`-${formatMillionsFixed(s.cost)}`} label="Program cost" size="sm" />
            <MetricCard value={formatMillionsFixed(s.net)} label="Net value" size="md" className="col-span-2" />
            <MetricCard value={`${s.roi}%`} label="Scenario ROI" size="sm" />
            <MetricCard value={`${s.paybackMonths} mo`} label="Scenario payback" size="sm" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 rounded-2xl border border-ink-600/60 bg-ink-850/40 p-6">
        <p className="text-sm font-medium text-mist-200">
          Finance recognises value only when an invoice or backfill is demonstrably avoided.
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-2 text-xs text-mist-400 sm:grid-cols-3">
          <li className="rounded-lg border border-ink-700/60 px-3 py-2">
            Disengagement value excluded
          </li>
          <li className="rounded-lg border border-ink-700/60 px-3 py-2">
            Early-exit replacement add-ons excluded
          </li>
          <li className="rounded-lg border border-ink-700/60 px-3 py-2">No double counting</li>
        </ul>
      </div>
    </ScreenChrome>
  );
}
