"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ScreenChrome } from "@/components/ScreenChrome";
import { frictionOptions } from "@/data/illustrativeDemo";

export default function FrictionSelectionPage() {
  const router = useRouter();

  return (
    <ScreenChrome backHref="/employee" backLabel="Back" eyebrow="Employee experience" wide>
      <h1 className="max-w-xl text-2xl font-semibold leading-snug tracking-tight text-mist-50 md:text-3xl">
        What would make staying at NovaCorp more valuable to you?
      </h1>
      <p className="mt-3 max-w-xl text-sm text-mist-400">
        Choose the one that feels most true. There is no wrong answer, and choosing
        &ldquo;no action needed&rdquo; is respected the same way as any other answer.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {frictionOptions.map((opt, i) => (
          <motion.button
            key={opt.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.04 }}
            onClick={() => router.push(`/employee/action?friction=${opt.key}`)}
            className="min-h-[44px] rounded-xl border border-ink-600/60 bg-ink-850/60 px-5 py-4 text-left text-sm font-medium text-mist-100 transition hover:border-accent-teal/40 hover:bg-ink-800 hover:text-accent-teal"
          >
            {opt.label}
          </motion.button>
        ))}
      </div>
    </ScreenChrome>
  );
}
