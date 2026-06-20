import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href: string };

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <header className="relative overflow-hidden border-b border-border pt-32 pb-14 sm:pt-36 sm:pb-16">
      <div className="bg-grid absolute inset-0 mask-fade-b opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden
      />
      <Container className="relative">
        {crumbs && (
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className={cn(
                "mb-6 flex items-center gap-1.5 text-xs text-faint",
                align === "center" && "justify-center",
              )}
            >
              {crumbs.map((c, i) => (
                <span key={c.href} className="inline-flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3 w-3" />}
                  {i < crumbs.length - 1 ? (
                    <Link
                      href={c.href}
                      className="transition-colors hover:text-foreground"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-muted">{c.label}</span>
                  )}
                </span>
              ))}
            </nav>
          </Reveal>
        )}

        <div
          className={cn(
            "flex flex-col gap-5",
            align === "center" && "items-center text-center",
          )}
        >
          {eyebrow && (
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={0.1}>
              <p
                className={cn(
                  "max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg",
                  align === "center" && "mx-auto",
                )}
              >
                {description}
              </p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.15}>
              <div className="mt-2">{children}</div>
            </Reveal>
          )}
        </div>
      </Container>
    </header>
  );
}
