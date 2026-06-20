import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Container } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { navItems } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <div className="bg-grid absolute inset-0 mask-radial opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[560px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden
      />
      <Container className="relative text-center">
        <p className="text-gradient-accent font-mono text-7xl font-bold tracking-tight sm:text-8xl">
          404
        </p>
        <h1 className="mt-6 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          This page took a different path
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonVariants({ variant: "accent", size: "lg" })}>
            <Home className="h-4 w-4" />
            Back home
          </Link>
          <Link
            href="/projects"
            className={buttonVariants({ variant: "secondary", size: "lg" })}
          >
            <ArrowLeft className="h-4 w-4" />
            View projects
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-faint">
          {navItems.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="transition-colors hover:text-foreground"
            >
              {n.label}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
