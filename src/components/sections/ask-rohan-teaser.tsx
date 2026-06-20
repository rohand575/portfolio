import Link from "next/link";
import { Bot, Sparkles, ArrowUpRight, Lock } from "lucide-react";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

const sampleQuestions = [
  "What AI projects has Rohan built?",
  "Tell me about his RAG experience.",
  "Would Rohan fit an MLOps role?",
  "What is his enterprise experience?",
];

export function AskRohanTeaser() {
  return (
    <Section id="ask-rohan">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border card-sheen p-7 shadow-premium sm:p-12">
            <div
              className="bg-dotgrid pointer-events-none absolute inset-0 opacity-50 mask-fade-b"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-accent/10 blur-[100px]"
              aria-hidden
            />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
              {/* Copy */}
              <div>
                <Badge variant="accent" size="sm">
                  <Sparkles className="h-3 w-3" />
                  Coming soon
                </Badge>
                <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                  Ask Rohan, anything
                </h2>
                <p className="mt-4 max-w-lg text-pretty leading-relaxed text-muted">
                  An AI assistant trained on my résumé, projects, experience, and
                  thesis — so recruiters and clients can get straight answers,
                  instantly. A RAG-powered chat that knows my work as well as I do.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/ask-rohan"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:brightness-105"
                  >
                    Preview the experience
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium transition hover:bg-card"
                  >
                    Ask me directly
                  </Link>
                </div>
              </div>

              {/* Chat mock */}
              <div className="rounded-2xl border border-border bg-background/50 p-5 backdrop-blur sm:p-6">
                <div className="flex items-center gap-3 border-b border-border pb-4">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/30 bg-accent-soft text-accent-strong">
                    <Bot className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Ask Rohan AI</p>
                    <p className="text-[11px] text-faint">
                      Knows my résumé, projects &amp; experience
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-tr-sm bg-card px-3.5 py-2 text-sm">
                    Tell me about his RAG experience.
                  </div>
                  <div className="w-fit max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-card/60 px-3.5 py-2 text-sm text-muted">
                    Rohan builds production RAG pipelines — from a LangChain +
                    FAISS PDF chatbot to context-aware retrieval over enterprise
                    data at Avanai…
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {sampleQuestions.map((q) => (
                    <span
                      key={q}
                      className="rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted"
                    >
                      {q}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-2.5 text-sm text-faint">
                  <Lock className="h-3.5 w-3.5" />
                  Chat is being trained — launching soon
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
