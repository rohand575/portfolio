export type ProjectStatus = "production" | "shipped" | "research" | "concept";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  status: ProjectStatus;
  featured: boolean;
  stack: string[];
  summary: string;
  problem: string;
  solution: string;
  architecture: { step: string; detail: string }[];
  outcomes: string[];
  learnings: string[];
  metrics?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "enterprise-ai-automation-agent",
    title: "Enterprise AI Automation Agent",
    tagline: "Multi-agent orchestration for end-to-end enterprise workflows.",
    category: "Agentic AI",
    year: "2026",
    role: "Architecture & Implementation",
    status: "production",
    featured: true,
    stack: ["n8n", "Python", "LLMs (GPT-4o)", "Vector DB", "RAG", "EU AI Act"],
    summary:
      "An AI-driven enterprise workflow system spanning intake, planning, execution, and memory — built with multi-agent orchestration and accountability baked in.",
    problem:
      "Most enterprise automation breaks the moment work gets ambiguous. Single-prompt scripts can't plan, can't recover, and offer no audit trail — so organisations stall at the proof-of-concept stage and never reach production. Teams need automation that can reason through a task and remain accountable while doing it.",
    solution:
      "I designed a system that decomposes work into four stages — intake, planning, execution, and memory — coordinated by a multi-agent orchestration layer. Specialised sub-agents handle discrete tasks via tool-calling, a vector store gives the system long-term memory, and human-in-the-loop approval gates keep a person in control of consequential actions. Every decision is captured through EU AI Act–aligned audit logging.",
    architecture: [
      { step: "Intake", detail: "Requests are parsed, classified, and grounded against enterprise context retrieved from a vector store." },
      { step: "Planning", detail: "An orchestrator decomposes the goal into a task graph and routes each task to a specialised sub-agent." },
      { step: "Execution", detail: "Sub-agents call tools and APIs, with human-in-the-loop approval gates on consequential actions." },
      { step: "Memory", detail: "Outcomes and context are written back to vector memory for continuity across sessions." },
      { step: "Governance", detail: "Audit logging, transparency, and oversight surfaces run across every stage for accountable deployment." },
    ],
    outcomes: [
      "A modular, production-grade architecture that mirrors real enterprise automation patterns.",
      "Accountable by design — every agent action is auditable and reversible behind approval gates.",
      "Sub-agent modularity that makes new use cases additive rather than a rewrite.",
    ],
    learnings: [
      "Orchestration beats bigger prompts: structure and routing matter more than model size.",
      "Governance is a feature, not overhead — it's what makes enterprises say yes.",
      "Designing for human oversight early prevents painful retrofits later.",
    ],
    metrics: [
      { label: "Workflow stages", value: "4 + Gov" },
      { label: "Architecture", value: "Multi-agent" },
      { label: "Compliance", value: "EU AI Act" },
    ],
  },
  {
    slug: "pdf-chatbot",
    title: "PDF Chatbot",
    tagline: "Conversational RAG over large document collections.",
    category: "Retrieval-Augmented Generation",
    year: "2024",
    role: "Builder",
    status: "shipped",
    featured: true,
    stack: ["Python", "LangChain", "FAISS", "Streamlit", "Embeddings"],
    summary:
      "A retrieval-augmented generation chatbot that turns static PDF libraries into a fast, conversational knowledge interface.",
    problem:
      "Finding a single fact inside a stack of dense PDFs means scrolling, searching, and re-reading — minutes lost per lookup, repeated across a team all day.",
    solution:
      "I built a RAG pipeline that chunks and embeds PDF collections into a FAISS vector index, retrieves the most relevant passages for a question via similarity search, and grounds the LLM's answer in those passages — delivered through a clean Streamlit chat interface.",
    architecture: [
      { step: "Ingest", detail: "PDFs are parsed and split into overlapping semantic chunks." },
      { step: "Embed", detail: "Chunks are embedded and stored in a FAISS vector index for fast similarity search." },
      { step: "Retrieve", detail: "Each question retrieves the top-k most relevant passages." },
      { step: "Generate", detail: "The LLM answers grounded strictly in retrieved context, reducing hallucination." },
    ],
    outcomes: [
      "Reduced manual document lookup from minutes to seconds.",
      "Answers are grounded in source passages, keeping responses trustworthy.",
      "A reusable RAG pattern that generalises to any document corpus.",
    ],
    learnings: [
      "Chunking strategy and overlap have an outsized effect on retrieval quality.",
      "Grounding + citations build user trust faster than fluent prose.",
    ],
    metrics: [
      { label: "Lookup time", value: "Minutes → seconds" },
      { label: "Retrieval", value: "FAISS vector search" },
      { label: "Pattern", value: "RAG" },
    ],
  },
  {
    slug: "sme-ai-readiness-checker",
    title: "SME AI Readiness Checker",
    tagline: "A guided assessment that turns AI uncertainty into a roadmap.",
    category: "Applied LLM Product",
    year: "2025",
    role: "Full-stack & AI",
    status: "shipped",
    featured: true,
    stack: ["Next.js", "Tailwind CSS", "OpenAI API", "TypeScript"],
    summary:
      "A web app that scores how ready a small or medium enterprise is to adopt AI, then generates a personalised adoption roadmap.",
    problem:
      "Most SMEs know AI matters but have no idea where to start. Generic advice doesn't account for their data maturity, processes, or risk posture — so they freeze.",
    solution:
      "I built a guided questionnaire that scores readiness across dimensions like data maturity, automation potential, and governance readiness. An LLM then turns those scores into context-aware recommendations and a structured, prioritised adoption roadmap.",
    architecture: [
      { step: "Assess", detail: "A guided questionnaire captures the organisation's current state across key dimensions." },
      { step: "Score", detail: "Responses are scored into a multi-dimensional readiness profile." },
      { step: "Recommend", detail: "The OpenAI API generates context-aware recommendations from the profile." },
      { step: "Roadmap", detail: "Output is assembled into a prioritised, structured adoption roadmap." },
    ],
    outcomes: [
      "Personalised readiness scores across multiple business dimensions.",
      "A concrete, prioritised roadmap instead of generic AI advice.",
      "A lead-generation surface for AI consulting conversations.",
    ],
    learnings: [
      "Structured scoring + LLM reasoning beats either approach alone.",
      "Constraining the model with a rubric produces consistent, defensible output.",
    ],
    metrics: [
      { label: "Dimensions", value: "Data · Automation · Governance" },
      { label: "Output", value: "Scored roadmap" },
      { label: "Stack", value: "Next.js + OpenAI" },
    ],
  },
  {
    slug: "conversational-guitar-ai",
    title: "Conversational AI for Guitar Pattern Generation",
    tagline: "Natural language to symbolic music — my Master's thesis.",
    category: "Research · NLP + Music",
    year: "2026",
    role: "Researcher & Engineer",
    status: "research",
    featured: true,
    stack: ["Python", "NLP", "Sequence Modelling", "Rule-based Systems"],
    summary:
      "A conversational system that translates natural-language requests into symbolic guitar strumming patterns and chord progressions.",
    problem:
      "Music-generation tools rarely speak a musician's language. Bridging free-form natural language and structured, playable symbolic music is genuinely hard — it needs both linguistic understanding and musical correctness.",
    solution:
      "For my M.Sc. thesis at SRH Berlin, I built a system that combines NLP to interpret intent, sequence modelling to generate musical structure, and rule-based mechanisms to keep output musically valid — producing guitar strumming patterns and chord progressions from a conversation.",
    architecture: [
      { step: "Understand", detail: "NLP interprets the musician's natural-language request and intent." },
      { step: "Generate", detail: "Sequence modelling produces candidate patterns and progressions." },
      { step: "Constrain", detail: "Rule-based mechanisms enforce musical validity and playability." },
      { step: "Respond", detail: "The system returns symbolic patterns through a conversational loop." },
    ],
    outcomes: [
      "A working natural-language-to-symbolic-music pipeline.",
      "Demonstrated that hybrid neural + rule-based design improves musical correctness.",
      "Connected my engineering work to a lifelong love of guitar.",
    ],
    learnings: [
      "Hybrid systems shine where pure generation drifts out of constraints.",
      "Domain rules are a cheap, powerful guardrail for creative generation.",
    ],
    metrics: [
      { label: "Domain", value: "NLP + Music" },
      { label: "Approach", value: "Hybrid neural + rules" },
      { label: "Context", value: "M.Sc. Thesis" },
    ],
  },
  {
    slug: "ai-news-automation",
    title: "AI News Automation",
    tagline: "An automated pipeline that curates and summarises AI news.",
    category: "Automation",
    year: "2025",
    role: "Builder",
    status: "shipped",
    featured: false,
    // TODO: confirm the real details/metrics for this project — copy below is a tasteful placeholder.
    stack: ["n8n", "LLMs", "RSS / APIs", "Automation"],
    summary:
      "An automation pipeline that ingests AI news from multiple sources, filters for signal, and delivers concise summaries.",
    problem:
      "Keeping up with AI is a full-time job on its own — the volume is overwhelming and most of it is noise.",
    solution:
      "I built an n8n-based pipeline that aggregates sources, uses an LLM to filter and summarise the most relevant items, and delivers a clean digest — turning hours of scanning into a few minutes of reading.",
    architecture: [
      { step: "Ingest", detail: "Sources are pulled on a schedule via RSS and APIs." },
      { step: "Filter", detail: "An LLM scores items for relevance and removes noise." },
      { step: "Summarise", detail: "Selected items are condensed into concise, skimmable summaries." },
      { step: "Deliver", detail: "The digest is formatted and delivered to the chosen channel." },
    ],
    outcomes: [
      "Turned hours of manual scanning into a few minutes of curated reading.",
      "A reusable automation blueprint for any content-curation use case.",
    ],
    learnings: [
      "Relevance filtering is where an LLM adds the most leverage in a pipeline.",
      "Good automation is invisible — it just hands you the signal.",
    ],
    metrics: [
      { label: "Trigger", value: "Scheduled" },
      { label: "Engine", value: "n8n + LLM" },
      { label: "Output", value: "Curated digest" },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
