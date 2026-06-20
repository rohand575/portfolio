"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";

const LINES = [
  "Initializing AI Systems",
  "Loading Memory",
  "Connecting Agents",
  "Ready.",
];

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Only show once per session.
    const seen = sessionStorage.getItem("rd_boot");
    if (seen) return;
    sessionStorage.setItem("rd_boot", "1");
    // Gating on sessionStorage (an external system) is a valid effect use.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(true);
    document.documentElement.style.overflow = "hidden";

    const total = reduce ? 350 : 1850;
    const perStep = (reduce ? 250 : 1500) / LINES.length;
    const timers = LINES.map((_, i) =>
      setTimeout(() => setStep(i + 1), perStep * i),
    );
    const end = setTimeout(() => {
      setVisible(false);
      document.documentElement.style.overflow = "";
    }, total);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(end);
      document.documentElement.style.overflow = "";
    };
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="bg-dotgrid absolute inset-0 opacity-50 mask-radial" />
          <div className="relative flex w-[min(90vw,420px)] flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/30 bg-accent-soft font-mono text-sm font-bold text-accent-strong">
                {site.initials}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
                {site.shortName} · AI Platform
              </span>
            </div>

            <ul className="flex flex-col gap-2 font-mono text-sm">
              {LINES.map((line, i) => (
                <li
                  key={line}
                  className="flex items-center gap-3"
                  style={{
                    opacity: step > i ? 1 : 0.25,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  <span
                    className={
                      step > i ? "text-accent-strong" : "text-faint"
                    }
                  >
                    {step > i ? "✓" : "›"}
                  </span>
                  <span
                    className={step > i ? "text-foreground" : "text-faint"}
                  >
                    {line}
                    {i < LINES.length - 1 && step === i + 1 && (
                      <span className="ml-0.5 animate-pulse">…</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="h-px w-full overflow-hidden bg-border">
              <motion.div
                className="h-full bg-accent"
                initial={{ width: "0%" }}
                animate={{ width: `${(step / LINES.length) * 100}%` }}
                transition={{ ease: "easeOut", duration: 0.4 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
