export type ExperienceKind = "work" | "education" | "future";

export type Experience = {
  id: string;
  kind: ExperienceKind;
  role: string;
  org: string;
  location: string;
  start: string;
  end: string | null; // null = Present
  period: string;
  summary: string;
  achievements: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    id: "tcs",
    kind: "work",
    role: "Systems Engineer",
    org: "Tata Consultancy Services",
    location: "Pune, India",
    start: "Jun 2019",
    end: "Jun 2022",
    period: "2019 — 2022",
    summary:
      "Began my engineering career supporting global enterprise clients — production reliability, data migrations, and internal tooling at scale.",
    achievements: [
      "Resolved production issues in Siemens Teamcenter for global enterprise clients, managing the incident lifecycle through ServiceNow.",
      "Executed UAT-to-Production data migrations, ensuring data integrity and minimal downtime during release cycles.",
      "Enhanced an internal CRM Android application for GE sales teams, improving field data capture and reporting.",
      "Conducted root-cause analysis for critical production incidents, documenting systemic fixes.",
    ],
    tech: ["ServiceNow", "Siemens Teamcenter", "Android", "SQL", "Incident Mgmt"],
  },
  {
    id: "metron",
    kind: "work",
    role: "Software Engineer",
    org: "Metron Security",
    location: "Pune, India",
    start: "Jun 2022",
    end: "Sep 2024",
    period: "2022 — 2024",
    summary:
      "Moved into data engineering — building Python pipelines and multi-cloud integrations for centralized security monitoring.",
    achievements: [
      "Designed and built Python data pipelines for log ingestion from Cisco, WatchGuard, ServiceNow, and Snowflake, enabling centralized security monitoring.",
      "Integrated AWS S3, Azure Blob, and Google Pub/Sub to establish scalable, multi-cloud data flows.",
      "Developed Logstash and OPAL parsers for JSON/CSV normalization, standardizing heterogeneous log formats.",
      "Delivered hybrid on-prem and cloud deployments with comprehensive handoff documentation.",
      "Built internal automation tools with the Slack and Jira APIs, reducing manual task tracking.",
    ],
    tech: [
      "Python",
      "AWS S3",
      "Azure Blob",
      "Google Pub/Sub",
      "Logstash",
      "Snowflake",
      "Slack API",
      "Jira API",
    ],
  },
  {
    id: "srh",
    kind: "education",
    role: "M.Sc. Computer Science — Big Data & AI",
    org: "SRH Berlin University of Applied Sciences",
    location: "Berlin, Germany",
    start: "Oct 2024",
    end: "Mar 2026",
    period: "2024 — 2026",
    summary:
      "Relocated to Berlin to specialize in Big Data & Artificial Intelligence — the pivot into AI engineering.",
    achievements: [
      "Thesis: Conversational AI System for Symbolic Guitar Pattern Generation — a natural-language-to-symbolic-music system combining NLP, sequence modelling, and rule-based mechanisms.",
      "Deepened expertise in machine learning, NLP, and large-scale data processing.",
      "Focused coursework on responsible AI, governance, and production ML thinking.",
    ],
    tech: ["NLP", "Sequence Modelling", "Machine Learning", "Python", "Big Data"],
  },
  {
    id: "avanai",
    kind: "work",
    role: "Forward Deployed Engineer",
    org: "Avanai GmbH",
    location: "Berlin, Germany",
    start: "Feb 2026",
    end: null,
    period: "2026 — Present",
    summary:
      "Working directly with enterprise clients to design and ship production-grade agentic AI systems — from architecture to deployment.",
    achievements: [
      "Designed and deployed production-grade agentic AI systems using n8n and large language models, implementing multi-agent orchestration for complex enterprise automation.",
      "Architected modular sub-agent frameworks enabling specialised task execution and improved maintainability.",
      "Built and maintained RAG pipelines for scalable, context-aware responses over large structured and unstructured enterprise datasets.",
      "Developed systematic AI evaluation pipelines to assess agent performance, accuracy, and reliability in production.",
      "Applied EU AI Act–aligned governance — audit logging, transparency, and human-oversight gates — for accountable deployment.",
    ],
    tech: [
      "n8n",
      "LLMs (GPT-4o)",
      "Multi-Agent",
      "RAG",
      "Vector DB",
      "EU AI Act",
      "Evaluation",
    ],
  },
  {
    id: "future",
    kind: "future",
    role: "What's next",
    org: "Open to the right mission",
    location: "Berlin / Remote (EU)",
    start: "Now",
    end: null,
    period: "The road ahead",
    summary:
      "Seeking full-time AI engineering roles and enterprise consulting engagements where agentic systems create measurable real-world impact.",
    achievements: [
      "Full-time AI / ML / Forward Deployed Engineering roles.",
      "Enterprise AI consulting — readiness, architecture, and delivery.",
      "Deepening MLOps, cloud AI, and agentic system design.",
    ],
    tech: ["MLOps", "Cloud AI", "Agentic AI", "Your mission"],
  },
];
