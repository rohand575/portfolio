import type { Metadata } from "next";
import Link from "next/link";
import { Download, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/layout/page-header";
import { Timeline } from "@/components/sections/timeline";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Rohan Dhanawade's professional journey — from Systems Engineer at TCS to Forward Deployed Engineer at Avanai, spanning enterprise reliability, data engineering, and production AI.",
  alternates: { canonical: "/experience" },
};

const stats = [
  { v: "5+", k: "Years in engineering" },
  { v: "4", k: "Organisations" },
  { v: "2", k: "Countries" },
  { v: "∞", k: "Systems shipped" },
];

export default function ExperiencePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Experience", url: "/experience" },
        ])}
      />
      <PageHeader
        eyebrow="Experience"
        title="A track record that compounds"
        description="Each role built on the last — from keeping global enterprise systems alive, to engineering data at scale, to shipping production AI."
      >
        <a
          href={site.resumePath}
          download
          className={buttonVariants({ variant: "secondary", size: "md" })}
        >
          <Download className="h-4 w-4" />
          Download résumé
        </a>
      </PageHeader>

      <Section className="py-12">
        <Container>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.k} delay={0.05 * i}>
                <div className="h-full bg-background p-6 text-center">
                  <p className="text-gradient-accent text-3xl font-bold tracking-tight sm:text-4xl">
                    {s.v}
                  </p>
                  <p className="mt-1 text-xs text-muted">{s.k}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Timeline showHeading={false} />

      <Section className="pt-0">
        <Container>
          <Reveal>
            <div className="flex flex-col items-center gap-5 rounded-3xl border border-border card-sheen p-10 text-center">
              <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                Think I&apos;d be a fit for your team?
              </h2>
              <p className="max-w-xl text-muted">
                I&apos;m open to full-time AI engineering roles and consulting
                engagements.
              </p>
              <Link
                href="/contact"
                className={buttonVariants({ variant: "accent", size: "lg" })}
              >
                Start a conversation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
