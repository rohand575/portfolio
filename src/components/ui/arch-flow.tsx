import { cn } from "@/lib/utils";

type Step = { step: string; detail: string };

export function ArchFlow({
  steps,
  variant = "full",
  className,
}: {
  steps: Step[];
  variant?: "full" | "compact";
  className?: string;
}) {
  return (
    <ol className={cn("relative flex flex-col", className)}>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={s.step} className="relative flex gap-4 pb-4 last:pb-0">
            {/* connector */}
            {!last && (
              <span
                aria-hidden
                className="absolute left-[0.95rem] top-8 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-accent/50 to-border"
              />
            )}
            <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border bg-card font-mono text-xs font-semibold text-accent-strong">
              {i + 1}
            </span>
            <div className={cn("pt-1", variant === "compact" && "pt-1.5")}>
              <p className="text-sm font-semibold tracking-tight">{s.step}</p>
              {variant === "full" && (
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {s.detail}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
