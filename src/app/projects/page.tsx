import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { PageHeader } from "@/components/layout/page-header";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI engineering case studies — agentic automation, production RAG, applied LLM products, and research, from problem to architecture to outcome.",
  alternates: { canonical: "/projects" },
};

const statusLabel: Record<string, string> = {
  production: "In Production",
  shipped: "Shipped",
  research: "Research",
  concept: "Concept",
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Projects", url: "/projects" },
        ])}
      />
      <PageHeader
        eyebrow="Projects"
        title="Case studies in applied AI"
        description="A selection of systems I've designed and shipped — each one framed by the problem it solved, the architecture behind it, and what it delivered."
      />

      <Section>
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={0.04 * i}>
                <SpotlightCard as="article" className="flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="accent" size="sm">
                      {p.category}
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {statusLabel[p.status]} · {p.year}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-pretty text-muted">{p.tagline}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted/90">
                    {p.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.slice(0, 4).map((s) => (
                      <Badge key={s} variant="default" size="sm">
                        {s}
                      </Badge>
                    ))}
                    {p.stack.length > 4 && (
                      <Badge variant="default" size="sm">
                        +{p.stack.length - 4}
                      </Badge>
                    )}
                  </div>

                  <Link
                    href={`/projects/${p.slug}`}
                    className="group/cta mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-strong"
                    aria-label={`Read the ${p.title} case study`}
                  >
                    Read case study
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </Link>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
