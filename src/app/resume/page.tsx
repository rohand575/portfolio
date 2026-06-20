import type { Metadata } from "next";
import { Download, ExternalLink, Mail, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { experiences } from "@/lib/data/experience";
import { education, languages, professionalSummary } from "@/lib/data/education";
import { skillGroups } from "@/lib/data/skills";
import { certifications } from "@/lib/data/certifications";
import { projects } from "@/lib/data/projects";
import { PageHeader } from "@/components/layout/page-header";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Résumé of Rohan Dhanawade — AI Engineer and Forward Deployed Engineer in Berlin. Experience, education, skills, certifications, and projects.",
  alternates: { canonical: "/resume" },
};

const work = experiences.filter((e) => e.kind === "work");

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border py-8 first:border-t-0">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-strong">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Résumé", url: "/resume" },
        ])}
      />
      <PageHeader
        eyebrow="Résumé"
        title="The full picture, on one page"
        description="Everything in a structured, readable format — or download the PDF for your records."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={site.resumePath}
            download
            className={buttonVariants({ variant: "accent", size: "md" })}
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
          <a
            href={site.resumePath}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            <ExternalLink className="h-4 w-4" />
            Open PDF
          </a>
        </div>
      </PageHeader>

      <Section>
        <Container className="max-w-4xl">
          <Reveal>
            <div className="rounded-3xl border border-border card-sheen p-7 shadow-premium sm:p-10">
              {/* Identity */}
              <div className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">
                    {site.name}
                  </h2>
                  <p className="mt-1 text-accent-strong">{site.role}</p>
                </div>
                <div className="flex flex-col gap-1.5 text-sm text-muted">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4" /> {site.location}
                  </span>
                  <a
                    href={site.social.email}
                    className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <Mail className="h-4 w-4" /> {site.email}
                  </a>
                  <div className="mt-1 flex gap-3">
                    <a
                      href={site.social.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                    >
                      <GithubIcon className="h-4 w-4" /> GitHub
                    </a>
                    <a
                      href={site.social.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                    >
                      <LinkedinIcon className="h-4 w-4" /> LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <Block title="Summary">
                <p className="leading-relaxed text-muted">{professionalSummary}</p>
              </Block>

              <Block title="Experience">
                <div className="space-y-7">
                  {work.map((e) => (
                    <div key={e.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-semibold tracking-tight">
                          {e.role}{" "}
                          <span className="font-normal text-accent-strong">
                            · {e.org}
                          </span>
                        </h3>
                        <span className="font-mono text-xs text-faint">
                          {e.start} — {e.end ?? "Present"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-faint">{e.location}</p>
                      <ul className="mt-3 space-y-2">
                        {e.achievements.map((a) => (
                          <li
                            key={a}
                            className="flex gap-2.5 text-sm leading-relaxed text-muted"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Block>

              <Block title="Education">
                <div className="space-y-5">
                  {education.map((e) => (
                    <div key={e.degree}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-semibold tracking-tight">
                          {e.degree}
                        </h3>
                        <span className="font-mono text-xs text-faint">
                          {e.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-accent-strong">
                        {e.school} · {e.location}
                      </p>
                      {e.detail && (
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {e.detail}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </Block>

              <Block title="Selected Projects">
                <div className="space-y-4">
                  {projects.slice(0, 4).map((p) => (
                    <div key={p.slug}>
                      <h3 className="text-sm font-semibold tracking-tight">
                        {p.title}{" "}
                        <span className="font-normal text-faint">
                          — {p.stack.slice(0, 4).join(", ")}
                        </span>
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {p.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </Block>

              <Block title="Technical Skills">
                <div className="space-y-3">
                  {skillGroups.map((g) => (
                    <div
                      key={g.title}
                      className="flex flex-col gap-1.5 sm:flex-row sm:gap-4"
                    >
                      <p className="w-44 shrink-0 text-sm font-medium">
                        {g.title}
                      </p>
                      <p className="text-sm text-muted">{g.items.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </Block>

              <Block title="Certifications">
                <div className="flex flex-wrap gap-2">
                  {certifications.map((c) => (
                    <Badge key={c.name} variant="outline" size="md">
                      {c.name} · {c.issuer}
                    </Badge>
                  ))}
                </div>
              </Block>

              <Block title="Languages">
                <div className="flex flex-wrap gap-6">
                  {languages.map((l) => (
                    <p key={l.name} className="text-sm">
                      <span className="font-medium">{l.name}</span>{" "}
                      <span className="text-muted">({l.level})</span>
                    </p>
                  ))}
                </div>
              </Block>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
