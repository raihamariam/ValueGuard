"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ScreenChrome } from "@/components/ScreenChrome";
import { Badge } from "@/components/Badge";
import {
  actionForFriction,
  frictionOptions,
  FrictionKey,
} from "@/data/illustrativeDemo";

function ActionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [confirmed, setConfirmed] = useState(false);

  const key = (searchParams.get("friction") as FrictionKey) ?? "career";
  const friction = frictionOptions.find((f) => f.key === key) ?? frictionOptions[0];
  const action = actionForFriction[key] ?? actionForFriction.career;
  const isNoAction = key === "no_action";

  return (
    <ScreenChrome backHref="/employee/friction" backLabel="Back" eyebrow="Employee experience">
      <AnimatePresence mode="wait">
        {!confirmed ? (
          <motion.div
            key="action"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-xs font-semibold uppercase tracking-widest text-mist-400">
              You said
            </div>
            <div className="mt-1 text-2xl font-semibold text-mist-50">{friction.label}</div>

            <div className="mt-6 rounded-2xl border border-ink-600/60 bg-ink-850/60 p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-accent-teal">
                {isNoAction ? "Recorded outcome" : "Agreed action"}
              </div>
              <div className="mt-2 text-lg font-medium text-mist-50">{action.summary}</div>

              {!isNoAction && (
                <div className="mt-6 grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-mist-400">Owner</div>
                    <div className="mt-1 text-sm font-medium text-mist-100">{action.owner}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-mist-400">Due</div>
                    <div className="mt-1 text-sm font-medium text-mist-100">{action.due}</div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center gap-2 border-t border-ink-700/60 pt-4">
                <Badge variant="human" />
                <span className="text-xs text-mist-400">
                  Your response remains separate from your performance record.
                </span>
              </div>
            </div>

            <button
              onClick={() => setConfirmed(true)}
              className="mt-8 min-h-[44px] rounded-full border border-accent-teal/50 bg-accent-teal/10 px-8 py-3 text-sm font-semibold uppercase tracking-widest text-accent-teal transition hover:bg-accent-teal/20"
            >
              Confirm
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-go/30 bg-go/5 p-8"
          >
            <div className="text-lg font-semibold text-mist-50">
              {isNoAction ? "No action recorded." : "Action created."}
            </div>
            <ul className="mt-4 space-y-2 text-sm text-mist-300">
              {!isNoAction && (
                <>
                  <li>Owner notified.</li>
                  <li>Follow-up scheduled.</li>
                </>
              )}
              <li>Normal support remains available at any time.</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => router.push("/chro")}
                className="rounded-full border border-ink-600/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-mist-300 hover:border-accent-teal/40 hover:text-accent-teal"
              >
                See the CHRO view →
              </button>
              <button
                onClick={() => router.push("/day-90")}
                className="rounded-full border border-ink-600/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-mist-300 hover:border-mist-300/50"
              >
                Return to Day 90
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenChrome>
  );
}

export default function ActionPage() {
  return (
    <Suspense fallback={null}>
      <ActionContent />
    </Suspense>
  );
}
