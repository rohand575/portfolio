"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { orbitSkills, type OrbitSkill } from "@/lib/data/skills";
import { site } from "@/lib/site";
import { Section, Container, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";

type RingConfig = {
  radius: number; // % of container half-size
  dur: number;
  dir: "normal" | "reverse";
  offset: number; // radians
  items: OrbitSkill[];
};

const ring = (n: 1 | 2 | 3) => orbitSkills.filter((s) => s.ring === n);

const RINGS: RingConfig[] = [
  { radius: 23, dur: 32, dir: "normal", offset: 0, items: ring(1) },
  { radius: 34, dur: 46, dir: "reverse", offset: 0.5, items: ring(2) },
  { radius: 44, dur: 60, dir: "normal", offset: 0.3, items: ring(3) },
];

export function SkillsUniverse() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<OrbitSkill | null>(null);

  return (
    <Section id="skills" className="overflow-hidden">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Skills Universe"
          title="The stack I build with"
          description="A living system of tools and techniques — orbiting the way they do in practice. Hover any technology to learn how I use it."
          className="mx-auto items-center"
        />

        <div className="mt-16 flex flex-col items-center">
          <div className="relative aspect-square w-full max-w-[34rem]">
            {/* Guide rings */}
            {RINGS.map((r) => (
              <div
                key={`guide-${r.radius}`}
                aria-hidden
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border"
                style={{ width: `${r.radius * 2}%`, height: `${r.radius * 2}%` }}
              />
            ))}

            {/* Center */}
            <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
              <div className="relative grid h-24 w-24 place-items-center rounded-full border border-accent/30 bg-card shadow-glow sm:h-28 sm:w-28">
                {!reduce && (
                  <>
                    <span className="absolute inset-0 rounded-full border border-accent/30 animate-pulse-ring" />
                    <span
                      className="absolute inset-0 rounded-full border border-accent/20 animate-pulse-ring"
                      style={{ animationDelay: "1.2s" }}
                    />
                  </>
                )}
                <div className="text-center">
                  <p className="text-gradient-accent text-lg font-bold tracking-tight">
                    {site.shortName}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                    Core
                  </p>
                </div>
              </div>
            </div>

            {/* Orbits */}
            {RINGS.map((r, ri) => (
              <div
                key={`ring-${ri}`}
                className="absolute inset-0"
                style={
                  reduce
                    ? undefined
                    : { animation: `orbit ${r.dur}s linear infinite ${r.dir}` }
                }
              >
                {r.items.map((skill, idx) => {
                  const theta =
                    (Math.PI * 2 * idx) / r.items.length + r.offset;
                  const x = 50 + r.radius * Math.cos(theta);
                  const y = 50 + r.radius * Math.sin(theta);
                  const counter = r.dir === "normal" ? "reverse" : "normal";
                  return (
                    <div
                      key={skill.name}
                      className="absolute"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <div
                        style={
                          reduce
                            ? undefined
                            : {
                                animation: `orbit ${r.dur}s linear infinite ${counter}`,
                              }
                        }
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setActive(skill)}
                          onMouseLeave={() => setActive(null)}
                          onFocus={() => setActive(skill)}
                          onBlur={() => setActive(null)}
                          className={cn(
                            "whitespace-nowrap rounded-full border bg-card/90 px-3 py-1.5 text-xs font-medium backdrop-blur transition-all duration-200 hover:scale-110",
                            active?.name === skill.name
                              ? "border-accent/60 text-accent-strong shadow-glow"
                              : "border-border text-muted hover:border-border-strong hover:text-foreground",
                          )}
                        >
                          {skill.name}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Detail panel */}
          <div className="mt-10 flex min-h-[3.5rem] max-w-md items-center justify-center text-center">
            {active ? (
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-semibold text-foreground">
                  {active.name}
                </span>{" "}
                — {active.detail}
              </p>
            ) : (
              <p className="inline-flex items-center gap-2 text-sm text-faint">
                <Sparkles className="h-4 w-4 text-accent-strong" />
                Hover a technology to see how I use it.
              </p>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
