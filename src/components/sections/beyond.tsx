import { Guitar, Dumbbell, Plane, Compass } from "lucide-react";
import { pursuits, type Pursuit } from "@/lib/data/beyond";
import { Section, Container, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const icons: Record<Pursuit["icon"], typeof Guitar> = {
  guitar: Guitar,
  dumbbell: Dumbbell,
  plane: Plane,
  compass: Compass,
};

export function Beyond() {
  return (
    <Section id="beyond">
      <Container>
        <SectionHeading
          eyebrow="Beyond Engineering"
          title="The person behind the systems"
          description="Good engineering comes from a well-rounded life. Here's what keeps mine balanced."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {pursuits.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <Reveal key={p.title} delay={0.05 * i}>
                <div className="group h-full bg-background p-7 transition-colors hover:bg-card">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-border text-accent-strong transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
