export type Education = {
  degree: string;
  school: string;
  location: string;
  period: string;
  detail?: string;
};

export const education: Education[] = [
  {
    degree: "M.Sc. Computer Science — Big Data & Artificial Intelligence",
    school: "SRH Berlin University of Applied Sciences",
    location: "Berlin, Germany",
    period: "Oct 2024 — Mar 2026",
    detail:
      "Thesis: Conversational AI System for Symbolic Guitar Pattern Generation — a natural-language-to-symbolic-music system combining NLP, sequence modelling, and rule-based mechanisms.",
  },
  {
    degree: "B.E. Computer Engineering",
    school: "Savitribai Phule Pune University",
    location: "Pune, India",
    period: "Aug 2015 — Apr 2019",
    detail: "CGPA: 8.04 / 10",
  },
];

export type Language = { name: string; level: string };

export const languages: Language[] = [
  { name: "Hindi", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "German", level: "A2" },
];

export const professionalSummary =
  "Forward Deployed Engineer and AI Engineer with 5+ years of experience designing production-grade agentic AI systems, enterprise automation workflows, and intelligent data pipelines. Experienced in responsible AI implementation, multi-agent orchestration, retrieval-augmented generation, and AI governance aligned with EU regulatory frameworks — focused on bridging AI research and real-world impact.";
