import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  FolderGit2,
  Briefcase,
  Award,
  GraduationCap,
  Database,
  Search,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { AskRohanPreview } from "@/components/sections/ask-rohan-preview";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Ask Rohan AI",
  description:
    "An AI assistant trained on Rohan Dhanawade's résumé, projects, experience, and thesis — ask recruiter-style questions and get instant, grounded answers. Preview available now.",
  alternates: { canonical: "/ask-rohan" },
};

const sources = [
  { label: "Résumé", Icon: FileText },
  { label: "Projects", Icon: FolderGit2 },
  { label: "Experience", Icon: Briefcase },
  { label: "Certifications", Icon: Award },
  { label: "Thesis", Icon: GraduationCap },
];

const pipeline = [
  { Icon: Database, title: "Knowledge", text: "Résumé, projects, experience, certifications, and thesis are embedded into a vector store." },
  { Icon: Search, title: "Retrieve", text: "Each question pulls the most relevant context via semantic search." },
  { Icon: MessageSquare, title: "Answer", text: "An LLM responds grounded strictly in Rohan's real, verifiable work." },
];

export default function AskRohanPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Ask Rohan AI", url: "/ask-rohan" },
        ])}
      />
      <PageHeader
        eyebrow="Ask Rohan AI"
        title="Ask Rohan, anything"
        description="A RAG-powered assistant that knows my work as well as I do — so recruiters and clients can get straight answers, instantly."
      >
        <Badge variant="accent" size="md">
          Preview live · full launch soon
        </Badge>
      </PageHeader>

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            {/* Left explanation */}
            <div className="space-y-8">
              <Reveal>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    What it knows
                  </h2>
                  <p className="mt-3 text-pretty leading-relaxed text-muted">
                    The assistant is grounded entirely in my real career data —
                    no invented claims. Try the preview on the right; the full
                    version will answer free-form questions over everything
                    below.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {sources.map((s) => (
                      <span
                        key={s.label}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3.5 py-2 text-sm text-muted"
                      >
                        <s.Icon className="h-4 w-4 text-accent-strong" />
                        {s.label}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    How it works
                  </h2>
                  <div className="mt-5 space-y-3">
                    {pipeline.map((p, i) => (
                      <div
                        key={p.title}
                        className="flex gap-4 rounded-2xl border border-border bg-card/40 p-4"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-background/50 text-accent-strong">
                          <p.Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold">
                            <span className="font-mono text-faint">
                              0{i + 1}
                            </span>{" "}
                            {p.title}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">
                            {p.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-border bg-accent-soft/40 p-6">
                  <p className="text-sm font-medium">
                    Prefer to ask me directly?
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    The real conversation is always open.
                  </p>
                  <Link
                    href="/contact"
                    className={buttonVariants({
                      variant: "accent",
                      size: "sm",
                      className: "mt-4",
                    })}
                  >
                    Get in touch
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right: live preview */}
            <Reveal delay={0.1}>
              <AskRohanPreview />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
