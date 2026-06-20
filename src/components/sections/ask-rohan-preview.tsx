"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Msg = { id: number; role: "user" | "assistant"; text: string };

const CANNED: { q: string; a: string }[] = [
  {
    q: "What AI projects has Rohan built?",
    a: "Rohan has built an Enterprise AI Automation Agent (multi-agent orchestration with governance), a PDF Chatbot using RAG, an SME AI Readiness Checker, an AI News Automation pipeline, and his Master's thesis — a conversational AI for guitar pattern generation.",
  },
  {
    q: "Tell me about his RAG experience.",
    a: "He's shipped RAG end-to-end: a LangChain + FAISS chatbot that turns PDF libraries into instant answers, and at Avanai he builds context-aware retrieval pipelines over large structured and unstructured enterprise datasets — always grounding answers in source passages.",
  },
  {
    q: "Would Rohan fit an MLOps role?",
    a: "Strong fit. He works with Docker, GitHub Actions, AWS and Azure, builds systematic AI evaluation pipelines, and is actively deepening MLOps and cloud AI — with production reliability instincts from years of enterprise engineering.",
  },
  {
    q: "What is his enterprise experience?",
    a: "Five-plus years: global enterprise reliability at TCS, security data pipelines and multi-cloud integration at Metron, and now Forward Deployed Engineer at Avanai — co-designing agentic AI with enterprise clients under EU AI Act–aligned governance.",
  },
];

const FALLBACK =
  "The full Ask Rohan AI — a RAG assistant over Rohan's résumé, projects, experience, and thesis — is launching soon. For now, try one of the suggested questions, or reach Rohan directly via the Contact page.";

export function AskRohanPreview() {
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 0,
      role: "assistant",
      text: "Hi — I'm a preview of Ask Rohan AI. Pick a question below and I'll answer from what I know about Rohan's work.",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const idRef = useRef(1);

  function respond(question: string, answer: string) {
    if (thinking) return;
    const uid = idRef.current++;
    setMessages((m) => [...m, { id: uid, role: "user", text: question }]);
    setThinking(true);
    const delay = reduce ? 150 : 650;
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: idRef.current++, role: "assistant", text: answer },
      ]);
      setThinking(false);
    }, delay);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setInput("");
    const match = CANNED.find(
      (c) => c.q.toLowerCase() === q.toLowerCase(),
    );
    respond(q, match ? match.a : FALLBACK);
  }

  const remaining = CANNED.filter((c) => !asked.includes(c.q));

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border card-sheen">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border bg-background/40 px-5 py-4">
        <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/30 bg-accent-soft text-accent-strong">
          <Bot className="h-4 w-4" />
        </span>
        <div className="flex-1">
          <p className="text-sm font-medium">Ask Rohan AI</p>
          <p className="text-[11px] text-faint">Preview · grounded in his CV</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-accent-strong">
          <Sparkles className="h-3 w-3" /> Preview
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-5" style={{ minHeight: 320 }}>
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-2.5",
                m.role === "user" && "flex-row-reverse",
              )}
            >
              <span
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full border",
                  m.role === "assistant"
                    ? "border-accent/30 bg-accent-soft text-accent-strong"
                    : "border-border bg-card text-muted",
                )}
              >
                {m.role === "assistant" ? (
                  <Bot className="h-3.5 w-3.5" />
                ) : (
                  <User className="h-3.5 w-3.5" />
                )}
              </span>
              <div
                className={cn(
                  "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  m.role === "assistant"
                    ? "rounded-tl-sm border border-border bg-card/60 text-muted"
                    : "rounded-tr-sm bg-accent text-accent-foreground",
                )}
              >
                {m.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {thinking && (
          <div className="flex gap-2.5">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent-soft text-accent-strong">
              <Bot className="h-3.5 w-3.5" />
            </span>
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-border bg-card/60 px-4 py-3">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-muted"
                  animate={reduce ? {} : { opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      {remaining.length > 0 && (
        <div className="flex flex-wrap gap-2 border-t border-border px-5 py-3">
          {remaining.map((c) => (
            <button
              key={c.q}
              type="button"
              onClick={() => {
                setAsked((a) => [...a, c.q]);
                respond(c.q, c.a);
              }}
              className="rounded-full border border-border bg-card/50 px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-foreground"
            >
              {c.q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 border-t border-border p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Rohan's work…"
          aria-label="Ask a question"
          className="flex-1 rounded-full border border-border bg-background/50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent/40"
        />
        <button
          type="submit"
          aria-label="Send"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground transition hover:brightness-105"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
