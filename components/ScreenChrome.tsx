"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function ScreenChrome({
  backHref,
  backLabel = "Back",
  eyebrow,
  title,
  children,
  wide = false,
}: {
  backHref?: string;
  backLabel?: string;
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="grid-glow relative min-h-screen bg-ink-950 text-mist-100">
      <header className="flex items-center justify-between px-6 py-5 md:px-10">
        <div className="flex items-center gap-4">
          {backHref ? (
            <Link
              href={backHref}
              className="flex items-center gap-1.5 rounded-full border border-ink-600/60 px-3 py-1.5 text-xs font-medium text-mist-300 transition hover:border-accent-teal/40 hover:text-accent-teal"
            >
              <ArrowLeft size={14} />
              {backLabel}
            </Link>
          ) : (
            <div />
          )}
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-mist-400">
          <span className="text-mist-100">NovaCorp</span>
          <span className="text-accent-teal">ValueGuard</span>
        </div>
      </header>

      {(eyebrow || title) && (
        <div className={`mx-auto px-6 pt-2 md:px-10 ${wide ? "max-w-6xl" : "max-w-4xl"}`}>
          {eyebrow && (
            <div className="text-xs font-semibold uppercase tracking-widest2 text-accent-teal">
              {eyebrow}
            </div>
          )}
          {title && (
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-mist-50 md:text-4xl">
              {title}
            </h1>
          )}
        </div>
      )}

      <main className={`mx-auto px-6 pb-28 pt-6 md:px-10 ${wide ? "max-w-6xl" : "max-w-4xl"}`}>
        {children}
      </main>

      <footer className="pointer-events-none fixed bottom-0 left-0 right-0 flex justify-center pb-3">
        <span className="rounded-full border border-ink-700/60 bg-ink-950/80 px-3 py-1 text-[10px] text-mist-400">
          Synthetic competition data. Prototype for decision demonstration.
        </span>
      </footer>
    </div>
  );
}
