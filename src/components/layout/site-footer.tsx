import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { navItems, site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";
import { Container } from "@/components/ui/section";

const socials = [
  { label: "GitHub", href: site.social.github, Icon: GithubIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: site.social.email, Icon: Mail },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border">
      <div className="bg-dotgrid absolute inset-0 opacity-40 mask-fade-b" aria-hidden />
      <Container className="relative py-16 sm:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-strong">
              Let&apos;s build
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Have an AI problem worth solving?
            </h2>
            <p className="mt-4 text-muted">
              Open to full-time AI engineering roles and enterprise consulting
              engagements.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:brightness-105"
              >
                Start a conversation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={site.resumePath}
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium transition hover:bg-card"
              >
                Download résumé
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-wider text-faint">
                Navigate
              </p>
              <ul className="flex flex-col gap-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-wider text-faint">
                Connect
              </p>
              <ul className="flex flex-col gap-2.5">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="mb-4 text-xs font-medium uppercase tracking-wider text-faint">
                Based in
              </p>
              <p className="inline-flex items-center gap-2 text-sm text-muted">
                <MapPin className="h-4 w-4" />
                {site.location}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-faint">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
            Designed &amp; built with intent
          </p>
        </div>
      </Container>
    </footer>
  );
}
