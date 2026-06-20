"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Compass,
  Plus,
  MapPin,
} from "lucide-react";
import { experiences, type ExperienceKind } from "@/lib/data/experience";
import { Section, Container, SectionHeading } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const iconFor: Record<ExperienceKind, typeof Briefcase> = {
  work: Briefcase,
  education: GraduationCap,
  future: Compass,
};

export function Timeline({ showHeading = true }: { showHeading?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  // First and last open by default to invite interaction.
  const [open, setOpen] = useState<Record<string, boolean>>({
    avanai: true,
  });

  return (
    <Section id="journey">
      <Container>
        {showHeading && (
          <SectionHeading
            eyebrow="Career Journey"
            title="From systems engineering to the AI frontier"
            description="Five-plus years across enterprise reliability, data engineering, and now production AI — each step compounding into the next."
          />
        )}

        <div ref={ref} className={cn("relative pl-2", showHeading && "mt-14")}>
          {/* Rail */}
          <div className="absolute bottom-2 left-[1.05rem] top-2 w-px bg-border sm:left-[1.55rem]" aria-hidden>
            <motion.div
              style={{ scaleY: fill }}
              className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent/70 to-accent/0"
            />
          </div>

          <ol className="flex flex-col gap-5">
            {experiences.map((exp, i) => {
              const Icon = iconFor[exp.kind];
              const isOpen = open[exp.id] ?? false;
              const isFuture = exp.kind === "future";
              return (
                <li key={exp.id} className="relative pl-12 sm:pl-16">
                  {/* Node */}
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ delay: 0.05 * i, type: "spring", stiffness: 300, damping: 20 }}
                    className={cn(
                      "absolute left-0 top-1.5 grid h-9 w-9 place-items-center rounded-full border bg-background sm:h-11 sm:w-11",
                      isFuture
                        ? "border-dashed border-accent/50 text-accent-strong"
                        : "border-border-strong text-foreground",
                    )}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </motion.span>

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: 0.04 * i }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpen((s) => ({ ...s, [exp.id]: !isOpen }))
                      }
                      aria-expanded={isOpen}
                      className={cn(
                        "group w-full rounded-2xl border border-border bg-card/50 p-5 text-left transition-all hover:border-border-strong sm:p-6",
                        isFuture && "border-dashed",
                      )}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                            {exp.role}
                          </h3>
                          <p className="mt-0.5 text-sm text-accent-strong">
                            {exp.org}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" size="sm" className="font-mono">
                            {exp.period}
                          </Badge>
                          <span
                            className={cn(
                              "grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border text-muted transition-all group-hover:border-accent/40 group-hover:text-accent-strong",
                              isOpen && "rotate-45",
                            )}
                          >
                            <Plus className="h-4 w-4" />
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-faint">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {exp.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-5 flex flex-col gap-2.5 border-t border-border pt-5">
                              {exp.achievements.map((a) => (
                                <li
                                  key={a}
                                  className="flex gap-3 text-sm leading-relaxed text-muted"
                                >
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                                  {a}
                                </li>
                              ))}
                            </ul>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {exp.tech.map((t) => (
                                <Badge key={t} variant="default" size="sm">
                                  {t}
                                </Badge>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
