import { BadgeCheck } from "lucide-react";
import { certifications } from "@/lib/data/certifications";
import { Section, Container, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function Certifications() {
  return (
    <Section id="certifications">
      <Container>
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials that back the work"
          description="Verified expertise across automation, cloud AI, and generative AI."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={0.05 * i}>
              <SpotlightCard className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-background/50 text-accent-strong">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-faint">
                    {c.category}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold leading-snug tracking-tight">
                  {c.name}
                </h3>
                <p className="mt-1 text-sm text-accent-strong">{c.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {c.blurb}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
