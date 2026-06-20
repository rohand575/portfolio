import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Target,
  Lightbulb,
  Workflow,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { projects, getProject } from "@/lib/data/projects";
import { site } from "@/lib/site";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { ArchFlow } from "@/components/ui/arch-flow";
import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.tagline,
      type: "article",
    },
  };
}

const statusLabel: Record<string, string> = {
  production: "In Production",
  shipped: "Shipped",
  research: "Research",
  concept: "Concept",
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Projects", url: "/projects" },
          { name: project.title, url: `/projects/${project.slug}` },
        ])}
      />

      {/* Header */}
      <header className="relative overflow-hidden border-b border-border pt-32 pb-14 sm:pt-36">
        <div className="bg-grid absolute inset-0 mask-fade-b opacity-50" aria-hidden />
        <div
          className="pointer-events-none absolute -top-24 right-0 h-72 w-[520px] rounded-full bg-accent/10 blur-[120px]"
          aria-hidden
        />
        <Container className="relative">
          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Badge variant="accent" size="sm">
                {project.category}
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {statusLabel[project.status]} · {project.year}
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 max-w-2xl text-pretty text-lg text-muted">
              {project.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <Badge key={s} variant="default" size="sm">
                  {s}
                </Badge>
              ))}
            </div>
          </Reveal>
        </Container>
      </header>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            {/* Main */}
            <div className="space-y-12">
              <Reveal>
                <div>
                  <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                    <Target className="h-5 w-5 text-accent-strong" />
                    The Problem
                  </h2>
                  <p className="mt-4 text-pretty leading-relaxed text-muted">
                    {project.problem}
                  </p>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                    <Lightbulb className="h-5 w-5 text-accent-strong" />
                    The Solution
                  </h2>
                  <p className="mt-4 text-pretty leading-relaxed text-muted">
                    {project.solution}
                  </p>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                    <Workflow className="h-5 w-5 text-accent-strong" />
                    Architecture
                  </h2>
                  <div className="mt-6 rounded-2xl border border-border bg-card/40 p-6 sm:p-8">
                    <ArchFlow steps={project.architecture} />
                  </div>
                </div>
              </Reveal>

              <div className="grid gap-8 sm:grid-cols-2">
                <Reveal>
                  <div>
                    <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                      <TrendingUp className="h-5 w-5 text-accent-strong" />
                      Outcomes
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {project.outcomes.map((o) => (
                        <li
                          key={o}
                          className="flex gap-3 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
                <Reveal delay={0.05}>
                  <div>
                    <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                      <Sparkles className="h-5 w-5 text-accent-strong" />
                      Learnings
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {project.learnings.map((l) => (
                        <li
                          key={l}
                          className="flex gap-3 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Sidebar */}
            <Reveal delay={0.1}>
              <aside className="space-y-4 lg:sticky lg:top-24">
                <div className="rounded-2xl border border-border card-sheen p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
                    Project details
                  </p>
                  <dl className="mt-4 divide-y divide-border text-sm">
                    <div className="flex justify-between py-3">
                      <dt className="text-faint">Role</dt>
                      <dd className="font-medium">{project.role}</dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-faint">Year</dt>
                      <dd className="font-medium">{project.year}</dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-faint">Status</dt>
                      <dd className="font-medium">
                        {statusLabel[project.status]}
                      </dd>
                    </div>
                  </dl>
                </div>

                {project.metrics && (
                  <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-card/40 p-6">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="text-lg font-semibold tracking-tight">
                          {m.value}
                        </p>
                        <p className="text-[11px] uppercase tracking-wider text-faint">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="rounded-2xl border border-border bg-accent-soft/40 p-6">
                  <p className="text-sm font-medium">
                    Want the deeper technical walkthrough?
                  </p>
                  <Link
                    href="/contact"
                    className={buttonVariants({
                      variant: "accent",
                      size: "sm",
                      className: "mt-4 w-full",
                    })}
                  >
                    Let&apos;s talk
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </aside>
            </Reveal>
          </div>

          {/* Prev / Next */}
          <nav className="mt-16 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                className="group rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:border-border-strong"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-faint">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </span>
                <p className="mt-1 font-medium transition-colors group-hover:text-accent-strong">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="group rounded-2xl border border-border bg-card/40 p-5 text-right transition-colors hover:border-border-strong sm:col-start-2"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-faint">
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <p className="mt-1 font-medium transition-colors group-hover:text-accent-strong">
                  {next.title}
                </p>
              </Link>
            )}
          </nav>
        </Container>
      </Section>
    </>
  );
}
