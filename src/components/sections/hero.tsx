"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Download, Calendar } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { NeuralField } from "@/components/fx/neural-field";

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const consoleLines = [
  { k: "agent.runtime", v: "online", accent: true },
  { k: "memory.store", v: "vector · connected" },
  { k: "orchestration", v: "multi-agent" },
  { k: "governance", v: "EU AI Act ✓", accent: true },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-20 noise"
    >
      {/* Background layers */}
      <div className="bg-grid absolute inset-0 mask-radial opacity-70" aria-hidden />
      <motion.div
        style={{ y: glowY }}
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full opacity-60 blur-[120px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,var(--glow),transparent_60%)]" />
      </motion.div>
      <div className="absolute inset-0" aria-hidden>
        <NeuralField className="h-full w-full opacity-70" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" aria-hidden />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center"
      >
        {/* Left */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for AI roles &amp; consulting
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.4rem]"
          >
            <span className="text-gradient">Building Enterprise AI Systems</span>
            <br />
            <span className="text-muted">That Create </span>
            <span className="text-gradient-accent">Real-World Impact.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            {site.subheadline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-wider text-faint"
          >
            <span>Forward Deployed Engineer</span>
            <span className="text-border-strong">/</span>
            <span>5+ Years</span>
            <span className="text-border-strong">/</span>
            <span>{site.location}</span>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <Link
                href="/projects"
                className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={site.resumePath}
                download
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
              >
                <Download className="h-4 w-4" />
                Download Résumé
              </a>
            </Magnetic>
            <Magnetic>
              <Link
                href="/contact"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                <Calendar className="h-4 w-4" />
                Book a Call
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right — system console */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
          className="lg:col-span-5"
        >
          <div className="glass animate-float rounded-2xl p-1.5 shadow-premium">
            <div className="rounded-xl border border-border bg-background/40 p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </div>
                <span className="font-mono text-[11px] text-faint">
                  rohan@ai-systems
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-2.5 font-mono text-[13px]">
                {consoleLines.map((l, i) => (
                  <motion.div
                    key={l.k}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + i * 0.12 }}
                    className="flex items-center justify-between"
                  >
                    <span className="text-faint">
                      <span className="text-accent-strong">▸</span> {l.k}
                    </span>
                    <span
                      className={cn(
                        "rounded-md px-2 py-0.5 text-xs",
                        l.accent
                          ? "bg-accent-soft text-accent-strong"
                          : "text-muted",
                      )}
                    >
                      {l.v}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {[
                  { k: "Domain", v: "Enterprise AI" },
                  { k: "Stack", v: "Agentic" },
                  { k: "Base", v: "Berlin" },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="rounded-lg border border-border bg-card/50 p-2.5"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-faint">
                      {s.k}
                    </p>
                    <p className="mt-1 text-xs font-medium">{s.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex h-9 w-5.5 items-start justify-center rounded-full border border-border-strong p-1">
          <motion.span
            animate={reduce ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
}
