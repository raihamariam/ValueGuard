"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ScreenChrome } from "@/components/ScreenChrome";
import { MetricCard } from "@/components/MetricCard";
import { Badge } from "@/components/Badge";
import { StatusPill } from "@/components/StatusPill";
import { historicalEvidence } from "@/data/historicalEvidence";
import { illustrativeDemo, programHealth } from "@/data/illustrativeDemo";

const PERSPECTIVES = [
  {
    href: "/employee",
    title: "Employee view",
    desc: "Experience the voluntary, confidential conversation offer.",
  },
  {
    href: "/chro",
    title: "CHRO view",
    desc: "Aggregate demand, implementation health, no raw responses.",
  },
  {
    href: "/cfo",
    title: "CFO view",
    desc: "Scenario lab — decision sensitivities, not a forecast.",
  },
];

export default function Day90Page() {
  return (
    <ScreenChrome backHref="/" backLabel="Landing" eyebrow="Day 90" title="Controlled pilot, in operation" wide>
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <span className="rounded-full border border-go/30 bg-go/10 px-3 py-1 font-semibold uppercase tracking-widest text-go">
          Pilot state: Running
        </span>
        <span className="rounded-full border border-caution/30 bg-caution/10 px-3 py-1 font-semibold uppercase tracking-widest text-caution">
          Scale status: Not yet eligible
        </span>
        <span className="rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3 py-1 font-semibold uppercase tracking-widest text-accent-blue">
          Historical priority population: {historicalEvidence.hipoCount.toLocaleString()} formal HiPos
        </span>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-mist-300">
          Choose a perspective
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PERSPECTIVES.map((p, i) => (
            <motion.div
              key={p.href}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={p.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6 transition hover:border-accent-teal/40 hover:bg-ink-800"
              >
                <div>
                  <div className="text-lg font-semibold text-mist-50">{p.title}</div>
                  <div className="mt-2 text-sm text-mist-400">{p.desc}</div>
                </div>
                <div className="mt-6 text-xs font-semibold uppercase tracking-widest text-accent-teal opacity-0 transition group-hover:opacity-100">
                  Enter →
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <div className="mb-3 flex items-center gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-mist-300">
            Day 90 operating snapshot
          </h2>
          <Badge variant="illustrative" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          <MetricCard value={illustrativeDemo.eligibleHiPos.toString()} label="Eligible HiPos" size="sm" />
          <MetricCard value={illustrativeDemo.offers.toString()} label="Offers made" size="sm" />
          <MetricCard value={illustrativeDemo.conversations.toString()} label="Voluntary conversations" size="sm" />
          <MetricCard value={illustrativeDemo.actionsAgreed.toString()} label="Actions agreed" size="sm" />
          <MetricCard
            value={illustrativeDemo.actionsProgressing.toString()}
            label="Actions underway / completed"
            size="sm"
          />
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-widest text-mist-300">
          Program health
        </h2>
        <div className="mt-3">
          {programHealth.map((row) => (
            <StatusPill key={row.label} label={row.label} status={row.status} />
          ))}
        </div>
      </div>
    </ScreenChrome>
  );
}
