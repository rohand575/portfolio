import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { featuredProjects } from "@/lib/data/projects";
import { Section, Container, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { ArchFlow } from "@/components/ui/arch-flow";
import { cn } from "@/lib/utils";

const statusLabel: Record<string, string> = {
  production: "In Production",
  shipped: "Shipped",
  research: "Research",
  concept: "Concept",
};

export function FeaturedProjects() {
  return (
    <Section id="projects" className="bg-surface/40">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Featured Work"
            title="Case studies, not screenshots"
            description="Each project framed the way it matters: the problem, the architecture, and the outcome."
            className="max-w-2xl"
          />
          <Reveal>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              All projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-6">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={0.04 * i}>
              <SpotlightCard as="article" className="p-6 sm:p-9">
                <div
                  className={cn(
                    "grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center",
                  )}
                >
                  {/* Text */}
                  <div className={cn(i % 2 === 1 && "lg:order-2")}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-faint">
                        0{i + 1}
                      </span>
                      <Badge variant="accent" size="sm">
                        {p.category}
                      </Badge>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {statusLabel[p.status]}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-pretty text-muted">{p.tagline}</p>

                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted/90">
                      {p.problem}
                    </p>

                    {p.metrics && (
                      <div className="mt-5 grid grid-cols-3 gap-3 border-y border-border py-4">
                        {p.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="text-sm font-semibold tracking-tight text-foreground">
                              {m.value}
                            </p>
                            <p className="mt-0.5 text-[11px] uppercase tracking-wider text-faint">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.stack.slice(0, 5).map((s) => (
                        <Badge key={s} variant="default" size="sm">
                          {s}
                        </Badge>
                      ))}
                    </div>

                    <Link
                      href={`/projects/${p.slug}`}
                      className="group/cta mt-7 inline-flex items-center gap-2 text-sm font-medium text-accent-strong"
                    >
                      Read the case study
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                    </Link>
                  </div>

                  {/* Architecture */}
                  <div
                    className={cn(
                      "rounded-2xl border border-border bg-background/40 p-5 sm:p-6",
                      i % 2 === 1 && "lg:order-1",
                    )}
                  >
                    <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                      Architecture
                    </p>
                    <ArchFlow steps={p.architecture.slice(0, 4)} variant="compact" />
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
