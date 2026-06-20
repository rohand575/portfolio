import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getAllInsights } from "@/lib/insights";
import { Section, Container, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";

export function InsightsPreview() {
  const insights = getAllInsights().slice(0, 4);
  if (insights.length === 0) return null;

  return (
    <Section id="insights" className="bg-surface/40">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Insights"
            title="Notes from the field"
            description="Practical writing on agentic systems, production RAG, governance, and automation."
            className="max-w-2xl"
          />
          <Reveal>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              All insights
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {insights.map((post, i) => (
            <Reveal key={post.slug} delay={0.05 * i}>
              <Link
                href={`/insights/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card/50 p-6 transition-all hover:border-border-strong hover:bg-card sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <Badge variant="accent" size="sm">
                    {post.tag}
                  </Badge>
                  <span className="text-xs text-faint">{post.readingTime}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent-strong">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {post.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs text-faint">
                    {formatDate(post.date)}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-strong" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
