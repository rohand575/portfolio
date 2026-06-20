export type OrbitSkill = {
  name: string;
  ring: 1 | 2 | 3;
  detail: string;
};

// Center = ROHAN. Items orbit on three rings.
export const orbitSkills: OrbitSkill[] = [
  { name: "Python", ring: 1, detail: "Primary language — pipelines, ML, and agent tooling." },
  { name: "LangChain", ring: 1, detail: "Composing LLM chains, tools, and retrieval." },
  { name: "RAG", ring: 1, detail: "Retrieval-augmented generation over enterprise data." },
  { name: "Agents", ring: 1, detail: "Multi-agent orchestration and sub-agent frameworks." },

  { name: "n8n", ring: 2, detail: "Certified Expert — production automation workflows." },
  { name: "Vector DBs", ring: 2, detail: "FAISS & pgvector for semantic memory and search." },
  { name: "AWS", ring: 2, detail: "S3, EC2 — scalable cloud infrastructure." },
  { name: "Azure", ring: 2, detail: "Cloud services and multi-cloud data flows." },
  { name: "Docker", ring: 2, detail: "Containerised, reproducible deployments." },

  { name: "Databricks", ring: 3, detail: "Big-data processing and GenAI workloads." },
  { name: "SQL", ring: 3, detail: "Relational modelling and analytics." },
  { name: "Redis", ring: 3, detail: "Low-latency caching and state." },
];

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Machine Learning",
    items: [
      "LLMs (GPT-4o)",
      "Agentic AI Systems",
      "Multi-Agent Orchestration",
      "Retrieval-Augmented Generation",
      "NLP",
      "Vector Search (FAISS)",
      "Prompt Engineering",
      "Machine Learning (scikit-learn)",
      "LangChain",
    ],
  },
  {
    title: "Automation & Integration",
    items: ["n8n", "REST APIs", "Logstash", "Google Pub/Sub", "Slack API", "Jira API", "ServiceNow"],
  },
  {
    title: "Languages",
    items: ["Python", "SQL", "C++", "R"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS (S3, EC2)", "Azure", "Docker", "GitHub Actions"],
  },
  {
    title: "Data Platforms",
    items: ["Databricks", "Snowflake", "Redis", "MySQL"],
  },
  {
    title: "AI Governance",
    items: ["EU AI Act Compliance", "Responsible AI Design", "Accountable AI Systems", "Audit Logging"],
  },
];
