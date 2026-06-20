import type { Metadata } from "next";
import { Mail, Calendar, MapPin, Download, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/layout/page-header";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Rohan Dhanawade — open to full-time AI engineering roles and enterprise AI consulting. Book a call, email, or connect on LinkedIn.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "Email", value: site.email, href: site.social.email, Icon: Mail, external: false },
  { label: "LinkedIn", value: "in/rohan-dhanawade", href: site.social.linkedin, Icon: LinkedinIcon, external: true },
  { label: "GitHub", value: "@rohand575", href: site.social.github, Icon: GithubIcon, external: true },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ])}
      />
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        description="Whether it's a full-time role or an enterprise AI engagement — I'd love to hear what you're building."
      />

      <Section>
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            {/* Left: details */}
            <div className="space-y-4">
              <Reveal>
                <div className="rounded-2xl border border-border card-sheen p-7">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                    </span>
                    <span className="font-medium">Available for new opportunities</span>
                  </div>
                  <div className="mt-5 space-y-3 text-sm text-muted">
                    <p className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-accent-strong" />
                      {site.location}
                    </p>
                    <p className="inline-flex items-center gap-2">
                      <Clock className="h-4 w-4 text-accent-strong" />
                      Typically replies within a day
                    </p>
                  </div>
                </div>
              </Reveal>

              {channels.map((c, i) => (
                <Reveal key={c.label} delay={0.05 * i}>
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-card/50 p-5 transition-all hover:border-border-strong hover:bg-card"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-background/50 text-accent-strong transition-colors group-hover:border-accent/40">
                      <c.Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-faint">
                        {c.label}
                      </p>
                      <p className="text-sm font-medium">{c.value}</p>
                    </div>
                  </a>
                </Reveal>
              ))}

              <Reveal delay={0.15}>
                <a
                  href={site.resumePath}
                  download
                  className="group flex items-center gap-4 rounded-2xl border border-dashed border-border-strong p-5 transition-colors hover:bg-card"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-background/50 text-accent-strong">
                    <Download className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-faint">
                      Résumé
                    </p>
                    <p className="text-sm font-medium">Download PDF</p>
                  </div>
                </a>
              </Reveal>
            </div>

            {/* Right: booking */}
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col rounded-2xl border border-border card-sheen p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent-soft text-accent-strong">
                    <Calendar className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight">
                      Book a call
                    </h2>
                    <p className="text-sm text-muted">
                      A focused 30 minutes to explore a fit.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-background/40 p-10 text-center">
                  <Calendar className="h-8 w-8 text-faint" />
                  <p className="mt-4 max-w-xs text-sm text-muted">
                    Scheduling opens here once the calendar is connected. In the
                    meantime, email me and we&apos;ll find a time.
                  </p>
                  <a
                    href={site.calendarUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:brightness-105"
                  >
                    <Calendar className="h-4 w-4" />
                    Open scheduler
                  </a>
                  {/* TODO: replace the button above with your Cal.com / Calendly
                      inline embed once you share the link. */}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
