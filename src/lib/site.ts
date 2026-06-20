export const site = {
  name: "Rohan Dhanawade",
  shortName: "Rohan",
  initials: "RD",
  role: "AI Engineer · Forward Deployed Engineer",
  title: "Rohan Dhanawade — AI Engineer & Forward Deployed Engineer",
  description:
    "AI Engineer and Forward Deployed Engineer based in Berlin, building enterprise AI systems, agentic workflows, RAG applications, and intelligent automation that move organizations from experimentation to execution.",
  url: "https://rohan-dhanawade.de",
  location: "Berlin, Germany",
  locale: "en_US",

  headline: ["Building Enterprise AI Systems", "That Create Real-World Impact."],
  subheadline:
    "I design agentic AI systems, intelligent automation workflows, and production-grade AI solutions that help organizations move from experimentation to execution.",

  email: "rohan.dhanawade97@gmail.com",
  phone: "+49 176 80019675",

  // TODO: replace with your real Cal.com / Calendly booking link when ready.
  calendarUrl: "https://cal.com/rohan-dhanawade",

  social: {
    github: "https://github.com/rohand575",
    linkedin: "https://www.linkedin.com/in/rohan-dhanawade-25a616142/",
    email: "mailto:rohan.dhanawade97@gmail.com",
  },

  resumePath: "/Rohan-Dhanawade-CV.pdf",

  keywords: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Forward Deployed Engineer",
    "Agentic AI",
    "RAG",
    "LLM",
    "Automation",
    "Berlin",
    "MLOps",
    "Artificial Intelligence",
    "n8n",
    "LangChain",
  ],
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Insights", href: "/insights" },
  { label: "Ask Rohan", href: "/ask-rohan" },
  { label: "Contact", href: "/contact" },
];

// Anchor links used on the landing page (in-page navigation).
export const sectionAnchors: NavItem[] = [
  { label: "Mission", href: "/#mission" },
  { label: "Journey", href: "/#journey" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Insights", href: "/#insights" },
  { label: "Contact", href: "/#contact" },
];
