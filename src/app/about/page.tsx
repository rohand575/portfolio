import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, GraduationCap, Languages as LangIcon } from "lucide-react";
import { site } from "@/lib/site";
import { skillGroups } from "@/lib/data/skills";
import { education, languages, professionalSummary } from "@/lib/data/education";
import { PageHeader } from "@/components/layout/page-header";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} — ${professionalSummary}`,
  alternates: { canonical: "/about" },
};

const facts = [
  { k: "Role", v: "Forward Deployed Engineer" },
  { k: "Experience", v: "5+ years" },
  { k: "Location", v: "Berlin, Germany" },
  { k: "Focus", v: "Agentic AI · RAG · Automation" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ])}
      />
      <PageHeader
        eyebrow="About"
        title="Bridging AI research and real-world impact"
        description="I'm Rohan — an AI Engineer and Forward Deployed Engineer in Berlin. I build agentic systems that organisations can actually trust in production."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={site.resumePath}
            download
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            <Download className="h-4 w-4" />
            Download résumé
          </a>
          <Link
            href="/contact"
            className={buttonVariants({ variant: "accent", size: "md" })}
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </PageHeader>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            {/* Narrative */}
            <div className="space-y-6 text-pretty leading-relaxed text-muted">
              <Reveal>
                <p className="text-lg text-foreground">{professionalSummary}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <p>
                  My path wasn&apos;t a straight line into AI — and that&apos;s my
                  advantage. I started at{" "}
                  <span className="text-foreground">Tata Consultancy Services</span>{" "}
                  keeping enterprise systems alive for global clients, learning
                  what production reliability really costs. At{" "}
                  <span className="text-foreground">Metron Security</span> I moved
                  into data engineering, building Python pipelines and multi-cloud
                  integrations.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  A Master&apos;s in Big Data &amp; AI at{" "}
                  <span className="text-foreground">SRH Berlin</span> turned that
                  foundation toward intelligence — and today, as a Forward Deployed
                  Engineer at <span className="text-foreground">Avanai</span>, I sit
                  with enterprise clients and ship agentic AI systems end to end:
                  multi-agent orchestration, RAG pipelines, evaluation, and EU AI
                  Act–aligned governance.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  I care about the unglamorous parts — accountability,
                  transparency, oversight — because they&apos;re what turns an
                  impressive demo into a system a business depends on.
                </p>
              </Reveal>
            </div>

            {/* Facts */}
            <Reveal delay={0.1}>
              <aside className="h-fit rounded-2xl border border-border card-sheen p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
                  At a glance
                </p>
                <dl className="mt-4 divide-y divide-border">
                  {facts.map((f) => (
                    <div
                      key={f.k}
                      className="flex items-center justify-between py-3"
                    >
                      <dt className="text-sm text-faint">{f.k}</dt>
                      <dd className="text-right text-sm font-medium">{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Skills */}
      <Section className="bg-surface/40">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Capabilities
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={0.04 * i}>
                <div className="h-full rounded-2xl border border-border bg-card/50 p-6">
                  <h3 className="text-sm font-semibold text-accent-strong">
                    {group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge key={item} variant="default" size="sm">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Education + Languages */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <Reveal>
                <h2 className="inline-flex items-center gap-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  <GraduationCap className="h-6 w-6 text-accent-strong" />
                  Education
                </h2>
              </Reveal>
              <div className="mt-8 space-y-4">
                {education.map((e, i) => (
                  <Reveal key={e.degree} delay={0.05 * i}>
                    <div className="rounded-2xl border border-border bg-card/50 p-6">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="max-w-md text-base font-semibold tracking-tight">
                          {e.degree}
                        </h3>
                        <Badge variant="outline" size="sm" className="font-mono">
                          {e.period}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-accent-strong">
                        {e.school} · {e.location}
                      </p>
                      {e.detail && (
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {e.detail}
                        </p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <Reveal>
                <h2 className="inline-flex items-center gap-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  <LangIcon className="h-6 w-6 text-accent-strong" />
                  Languages
                </h2>
              </Reveal>
              <Reveal delay={0.05}>
                <div className="mt-8 space-y-3">
                  {languages.map((l) => (
                    <div
                      key={l.name}
                      className={cn(
                        "flex items-center justify-between rounded-xl border border-border bg-card/50 px-5 py-4",
                      )}
                    >
                      <span className="font-medium">{l.name}</span>
                      <span className="text-sm text-muted">{l.level}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
