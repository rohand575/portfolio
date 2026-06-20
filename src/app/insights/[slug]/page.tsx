import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getInsight, getInsightSlugs, getAllInsights } from "@/lib/insights";
import { formatDate } from "@/lib/format";
import { site } from "@/lib/site";
import { Section, Container } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return getInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return { title: "Insight not found" };
  return {
    title: post.meta.title,
    description: post.meta.description,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      type: "article",
      title: `${post.meta.title} — ${site.name}`,
      description: post.meta.description,
      publishedTime: post.meta.date,
    },
  };
}

const mdxComponents = {
  a: ({ href = "", ...props }: React.ComponentProps<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noreferrer" {...props} />
    ),
};

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
  });

  const related = getAllInsights()
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Insights", url: "/insights" },
          { name: post.meta.title, url: `/insights/${slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.meta.title,
          description: post.meta.description,
          datePublished: post.meta.date,
          author: { "@type": "Person", name: site.name },
          url: `${site.url}/insights/${slug}`,
        }}
      />

      <header className="relative overflow-hidden border-b border-border pt-32 pb-12 sm:pt-36">
        <div className="bg-grid absolute inset-0 mask-fade-b opacity-50" aria-hidden />
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
          aria-hidden
        />
        <Container className="relative max-w-3xl">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All insights
          </Link>
          <div className="mt-7 flex items-center gap-3">
            <Badge variant="accent" size="sm">
              {post.meta.tag}
            </Badge>
            <span className="text-xs text-faint">
              {formatDate(post.meta.date)} · {post.meta.readingTime}
            </span>
          </div>
          <h1 className="mt-5 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {post.meta.title}
          </h1>
          <p className="mt-4 text-pretty text-lg text-muted">
            {post.meta.description}
          </p>
        </Container>
      </header>

      <Section>
        <Container className="max-w-3xl">
          <article
            className="prose prose-neutral max-w-none dark:prose-invert
              prose-headings:font-semibold prose-headings:tracking-tight
              prose-h2:mt-12 prose-h2:text-2xl
              prose-h3:text-xl
              prose-p:text-muted prose-p:leading-relaxed
              prose-li:text-muted prose-li:marker:text-accent
              prose-strong:text-foreground
              prose-a:text-accent-strong prose-a:font-medium prose-a:no-underline hover:prose-a:underline
              prose-code:rounded prose-code:bg-card prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:font-normal prose-code:before:content-[''] prose-code:after:content-['']
              prose-pre:rounded-2xl prose-pre:border prose-pre:border-border prose-pre:bg-card
              prose-blockquote:border-l-accent prose-blockquote:text-muted"
          >
            {content}
          </article>

          {/* Author / CTA */}
          <div className="mt-14 flex flex-col items-start gap-4 rounded-2xl border border-border card-sheen p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/30 bg-accent-soft font-mono text-sm font-bold text-accent-strong">
                {site.initials}
              </span>
              <div>
                <p className="font-medium">{site.name}</p>
                <p className="text-sm text-muted">{site.role}</p>
              </div>
            </div>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "accent", size: "md" })}
            >
              Work with me
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-12">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
                Keep reading
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/insights/${r.slug}`}
                    className="group rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:border-border-strong"
                  >
                    <Badge variant="default" size="sm">
                      {r.tag}
                    </Badge>
                    <p className="mt-3 font-medium leading-snug transition-colors group-hover:text-accent-strong">
                      {r.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
