export type Certification = {
  name: string;
  issuer: string;
  category: string;
  blurb: string;
};

export const certifications: Certification[] = [
  {
    name: "n8n Certified Expert Partner",
    issuer: "n8n",
    category: "Automation",
    blurb: "Expert-level certification in building production automation workflows.",
  },
  {
    name: "OCI AI Foundations Associate",
    issuer: "Oracle",
    category: "Cloud AI",
    blurb: "Foundations of AI and machine learning on Oracle Cloud Infrastructure.",
  },
  {
    name: "Generative AI Fundamentals",
    issuer: "Databricks",
    category: "Generative AI",
    blurb: "Core concepts of generative AI, LLMs, and the Databricks platform.",
  },
  {
    name: "MTA: Security Fundamentals",
    issuer: "Microsoft",
    category: "Security",
    blurb: "Fundamentals of security, networking, and infrastructure.",
  },
];
