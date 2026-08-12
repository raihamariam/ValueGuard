"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ScreenChrome } from "@/components/ScreenChrome";
import { DecisionButton } from "@/components/DecisionButton";
import { Badge } from "@/components/Badge";

export default function EmployeeOfferPage() {
  const router = useRouter();
  const [declined, setDeclined] = useState(false);

  return (
    <ScreenChrome backHref="/day-90" backLabel="Day 90" eyebrow="Employee experience" title="">
      <AnimatePresence mode="wait">
        {!declined ? (
          <motion.div
            key="offer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-2 flex items-center gap-2">
              <Badge variant="confidential" />
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-mist-50 md:text-4xl">
              Hi, Alex.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-mist-200">
              NovaCorp is offering you a confidential ValueGuard conversation.
            </p>

            <div className="mt-8 rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-mist-400">
                This is not
              </div>
              <ul className="mt-3 space-y-2 text-sm text-mist-300">
                <li className="flex items-center gap-2">
                  <span className="text-stop">✕</span> a performance review
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-stop">✕</span> a flight-risk assessment
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-stop">✕</span> mandatory
                </li>
              </ul>
              <p className="mt-4 text-sm text-mist-400">
                Your direct manager does not receive your raw response. Your answers are not
                added to your performance record.
              </p>
            </div>

            <p className="mt-8 text-lg font-medium text-mist-100">
              Would a conversation be useful?
            </p>
            <div className="mt-4 flex flex-wrap gap-4">
              <DecisionButton
                label="YES"
                tone="go"
                onClick={() => router.push("/employee/friction")}
                className="min-w-[160px]"
              />
              <DecisionButton
                label="NOT NOW"
                tone="neutral"
                onClick={() => setDeclined(true)}
                className="min-w-[160px]"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="declined"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-ink-600/60 bg-ink-850/60 p-8"
          >
            <div className="text-lg font-semibold text-mist-50">No problem.</div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-mist-300">
              Normal support remains available outside the pilot. Alex&rsquo;s decision is
              respected — nothing is flagged, and nothing changes about how Alex is treated.
            </p>
            <button
              onClick={() => router.push("/day-90")}
              className="mt-6 rounded-full border border-ink-600/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-mist-300 hover:border-accent-teal/40 hover:text-accent-teal"
            >
              Return to Day 90
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenChrome>
  );
}
