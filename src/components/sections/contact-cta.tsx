import { Mail, Calendar, FileText, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";

const channels = [
  {
    label: "Email",
    value: site.email,
    href: site.social.email,
    Icon: Mail,
    external: false,
  },
  {
    label: "Book a Call",
    value: "Schedule 30 minutes",
    href: site.calendarUrl,
    Icon: Calendar,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "in/rohan-dhanawade",
    href: site.social.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: "@rohand575",
    href: site.social.github,
    Icon: GithubIcon,
    external: true,
  },
];

export function ContactCTA() {
  return (
    <Section id="contact" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]"
        aria-hidden
      />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available now
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s build something{" "}
              <span className="text-gradient-accent">that matters</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-muted sm:text-lg">
              Open to full-time AI engineering roles and enterprise consulting
              engagements. If you&apos;re moving from AI experimentation to
              execution, let&apos;s talk.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-2">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={0.04 * i}>
              <a
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noreferrer" : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card/50 p-5 transition-all hover:border-border-strong hover:bg-card"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-background/50 text-accent-strong transition-colors group-hover:border-accent/40">
                  <c.Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-faint">
                    {c.label}
                  </p>
                  <p className="truncate text-sm font-medium">{c.value}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-strong" />
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-6 flex max-w-3xl justify-center">
          <a
            href={site.resumePath}
            download
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <FileText className="h-4 w-4" />
            Or download my résumé (PDF)
          </a>
        </div>
      </Container>
    </Section>
  );
}
