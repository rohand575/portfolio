import { Cpu, GraduationCap, TrendingUp, MapPin } from "lucide-react";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const tiles = [
  {
    icon: GraduationCap,
    label: "Master's Thesis",
    value: "Conversational AI for Guitar Pattern Generation",
  },
  {
    icon: TrendingUp,
    label: "Currently Learning",
    value: "MLOps · Cloud AI · Agentic AI",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Berlin, Germany",
  },
];

export function Mission() {
  return (
    <Section id="mission">
      <Container>
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl p-7 shadow-premium sm:p-10">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-[100px]"
              aria-hidden
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent-strong">
                  <span className="h-px w-6 bg-accent/50" />
                  Current Mission
                </span>
                <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                  Forward Deployed Engineer{" "}
                  <span className="text-muted">@</span>{" "}
                  <span className="text-gradient-accent">Avanai</span>
                </h2>
                <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted">
                  Working directly with enterprise clients to design and deploy
                  production-grade agentic AI systems — multi-agent
                  orchestration, RAG pipelines, and EU AI Act–aligned governance
                  that move organisations from experimentation to execution.
                </p>
                <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-border bg-card/60 px-4 py-2">
                  <Cpu className="h-4 w-4 text-accent-strong" />
                  <span className="text-sm text-muted">
                    Building Enterprise AI Systems
                  </span>
                </div>
              </div>

              <div className="grid gap-3">
                {tiles.map((t, i) => (
                  <Reveal key={t.label} delay={0.05 * i}>
                    <div className="group flex items-start gap-4 rounded-2xl border border-border bg-card/50 p-4 transition-colors hover:border-border-strong">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-background/50 text-accent-strong transition-colors group-hover:border-accent/40">
                        <t.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-faint">
                          {t.label}
                        </p>
                        <p className="mt-1 text-sm font-medium leading-snug">
                          {t.value}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
