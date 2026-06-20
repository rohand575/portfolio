import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const INSIGHTS_DIR = path.join(process.cwd(), "src/content/insights");

export type InsightMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tag: string;
  readingTime: string;
};

function readingTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export function getInsightSlugs(): string[] {
  if (!fs.existsSync(INSIGHTS_DIR)) return [];
  return fs
    .readdirSync(INSIGHTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getInsight(slug: string): { meta: InsightMeta; content: string } | null {
  const file = path.join(INSIGHTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    content,
    meta: {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      date: String(data.date ?? ""),
      tag: String(data.tag ?? "Insight"),
      readingTime: readingTime(content),
    },
  };
}

export function getAllInsights(): InsightMeta[] {
  return getInsightSlugs()
    .map((slug) => getInsight(slug)?.meta)
    .filter((m): m is InsightMeta => Boolean(m))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
