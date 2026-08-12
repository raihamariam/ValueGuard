"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="grid-glow relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink-950 px-6 text-center text-mist-100">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 30%, rgba(63,214,196,0.05), transparent 55%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-xs font-semibold uppercase tracking-widest2 text-mist-400"
      >
        NovaCorp
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5 }}
        className="mt-3 text-5xl font-semibold tracking-tight text-mist-50 md:text-7xl"
      >
        Value<span className="text-accent-teal">Guard</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="mt-10 flex flex-col items-center gap-2"
      >
        <div className="font-mono text-sm tracking-widest text-mist-400">17 NOVEMBER 2026</div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.9 }}
          className="rounded-full border border-accent-teal/30 bg-accent-teal/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-teal"
        >
          Day 90 of controlled pilot
        </motion.div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.3 }}
        className="mt-8 max-w-md text-sm leading-relaxed text-mist-300"
      >
        90 days since NovaCorp approved the controlled ValueGuard pilot.
        <br />
        Welcome to NovaCorp&rsquo;s future.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 2.7 }}
        className="mt-10"
      >
        <Link
          href="/day-90"
          className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-accent-teal/50 bg-accent-teal/10 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-accent-teal transition hover:bg-accent-teal/20"
        >
          Enter ValueGuard
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.2 }}
        className="absolute bottom-8 text-[11px] uppercase tracking-widest text-mist-500"
      >
        Illustrative operating prototype
      </motion.div>
    </div>
  );
}
