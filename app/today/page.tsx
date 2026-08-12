"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const GATES = [
  { time: "30 days", label: "Govern" },
  { time: "90 days", label: "Prove integrity" },
  { time: "6–12 months", label: "Earn scale" },
];

export default function TodayPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink-950 px-6 text-center text-mist-100">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-xs font-semibold uppercase tracking-widest2 text-mist-400"
      >
        13 August 2026
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="mt-3 text-4xl font-semibold tracking-tight text-mist-50 md:text-5xl"
      >
        Welcome back to today
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-5 max-w-md text-sm leading-relaxed text-mist-300"
      >
        None of what you just experienced exists yet.
        <br />
        But it can start Monday.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65 }}
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {GATES.map((g) => (
          <div
            key={g.label}
            className="rounded-2xl border border-ink-600/60 bg-ink-850/60 px-6 py-5"
          >
            <div className="text-xs font-semibold uppercase tracking-widest text-accent-teal">
              {g.time}
            </div>
            <div className="mt-1 text-sm font-medium text-mist-100">{g.label}</div>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.95 }}
        className="mt-12"
      >
        <div className="text-xl font-semibold tracking-tight text-mist-50 md:text-2xl">
          Approve the ValueGuard controlled pilot
        </div>
        <p className="mt-3 text-sm text-mist-400">
          Listen → act → learn → scale only when value is proven.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="mt-10"
      >
        <Link
          href="/"
          className="rounded-full border border-ink-600/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-mist-400 hover:border-accent-teal/40 hover:text-accent-teal"
        >
          Restart experience
        </Link>
      </motion.div>
    </div>
  );
}
