"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Home, RotateCcw, Keyboard } from "lucide-react";

const SEQUENCE = [
  "/",
  "/day-90",
  "/employee",
  "/employee/friction",
  "/employee/action",
  "/chro",
  "/cfo",
  "/agency",
  "/scale-gate",
  "/month-6",
  "/today",
];

const JUMP_MAP: Record<string, string> = {
  "1": "/employee",
  "2": "/chro",
  "3": "/cfo",
  "4": "/scale-gate",
  "5": "/agency",
  "6": "/month-6",
  "0": "/day-90",
};

export function PresenterControls() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const currentIndex = SEQUENCE.indexOf(pathname);

  const go = useCallback(
    (href: string) => {
      router.push(href);
    },
    [router]
  );

  const next = useCallback(() => {
    const idx = currentIndex === -1 ? 0 : Math.min(currentIndex + 1, SEQUENCE.length - 1);
    go(SEQUENCE[idx]);
  }, [currentIndex, go]);

  const prev = useCallback(() => {
    const idx = currentIndex === -1 ? 0 : Math.max(currentIndex - 1, 0);
    go(SEQUENCE[idx]);
  }, [currentIndex, go]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;

      if (e.key === "ArrowRight") {
        next();
      } else if (e.key === "ArrowLeft") {
        prev();
      } else if (e.key.toLowerCase() === "r") {
        go("/");
      } else if (JUMP_MAP[e.key]) {
        go(JUMP_MAP[e.key]);
      } else if (e.key.toLowerCase() === "p") {
        setOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, prev, go]);

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {open && (
        <div className="w-72 rounded-xl border border-ink-600/70 bg-ink-900/95 p-3 text-xs text-mist-300 shadow-2xl backdrop-blur">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold uppercase tracking-widest text-mist-400">
              Presenter
            </span>
            <span className="text-mist-500">{pathname}</span>
          </div>
          <div className="mb-3 flex gap-2">
            <button
              onClick={prev}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-ink-600/60 py-2 hover:border-accent-teal/40 hover:text-accent-teal"
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <button
              onClick={next}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-ink-600/60 py-2 hover:border-accent-teal/40 hover:text-accent-teal"
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
          <div className="mb-3 flex gap-2">
            <button
              onClick={() => go("/day-90")}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-ink-600/60 py-2 hover:border-accent-teal/40 hover:text-accent-teal"
            >
              <Home size={14} /> Day 90
            </button>
            <button
              onClick={() => go("/")}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-ink-600/60 py-2 hover:border-stop/40 hover:text-stop"
            >
              <RotateCcw size={14} /> Restart
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { k: "1", to: "/employee", label: "Employee" },
              { k: "2", to: "/chro", label: "CHRO" },
              { k: "3", to: "/cfo", label: "CFO" },
              { k: "4", to: "/scale-gate", label: "Gate" },
              { k: "5", to: "/agency", label: "Agency" },
              { k: "6", to: "/month-6", label: "Month 6" },
            ].map((item) => (
              <button
                key={item.k}
                onClick={() => go(item.to)}
                className="rounded-lg border border-ink-700/60 py-1.5 text-[10px] hover:border-accent-teal/40 hover:text-accent-teal"
              >
                {item.k} · {item.label}
              </button>
            ))}
          </div>
          <div className="mt-3 border-t border-ink-700/60 pt-2 text-[10px] text-mist-500">
            → / ← navigate · R restart · 1–6 jump · P toggle
          </div>
        </div>
      )}
      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-600/60 bg-ink-900/90 text-mist-400 shadow-lg">
        <Keyboard size={16} />
      </div>
    </div>
  );
}
