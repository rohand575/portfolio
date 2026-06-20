import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllInsights } from "@/lib/insights";
import { formatDate } from "@/lib/format";
import { PageHeader } from "@/components/layout/page-header";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical writing on building agentic AI systems, production RAG, AI governance and the EU AI Act, and enterprise automation.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const insights = getAllInsights();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Insights", url: "/insights" },
        ])}
      />
      <PageHeader
        eyebrow="Insights"
        title="Notes from the field"
        description="What I've learned shipping AI into the real world — agents, retrieval, governance, and automation that lasts."
      />

      <Section>
        <Container>
          {insights.length === 0 ? (
            <p className="text-muted">No posts yet — check back soon.</p>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {insights.map((post, i) => (
                <Reveal key={post.slug} delay={0.04 * i}>
                  <Link
                    href={`/insights/${post.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card/50 p-7 transition-all hover:border-border-strong hover:bg-card"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="accent" size="sm">
                        {post.tag}
                      </Badge>
                      <span className="text-xs text-faint">
                        {post.readingTime}
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent-strong sm:text-2xl">
                      {post.title}
                    </h2>
                    <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted">
                      {post.description}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="text-xs text-faint">
                        {formatDate(post.date)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-strong">
                        Read
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
