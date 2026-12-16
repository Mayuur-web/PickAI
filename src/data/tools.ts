import type { Tool } from "@/lib/types";
import { categoryById } from "./categories";
import { chatTools } from "./tools-chat";
import { imageTools } from "./tools-image";
import { videoTools } from "./tools-video";
import { audioTools } from "./tools-audio";
import { codeTools } from "./tools-code";
import { writingTools } from "./tools-writing";
import { productivityTools } from "./tools-productivity";
import { automationTools } from "./tools-automation";
import { educationTools, businessTools } from "./tools-education-business";

export const tools: Tool[] = [
  ...chatTools,
  ...imageTools,
  ...videoTools,
  ...audioTools,
  ...codeTools,
  ...writingTools,
  ...productivityTools,
  ...automationTools,
  ...educationTools,
  ...businessTools,
].sort((a, b) => a.name.localeCompare(b.name));

export const toolBySlug: Record<string, Tool> = Object.fromEntries(tools.map((t) => [t.slug, t]));

export const featuredTools = tools.filter((t) => t.featured);

export function toolsByCategory(categoryId: string) {
  return tools.filter((t) => t.category === categoryId);
}

export function getAlternatives(tool: Tool): { tool: Tool; explicit: boolean }[] {
  const explicit = tool.alternatives
    .map((slug) => toolBySlug[slug])
    .filter((t): t is Tool => Boolean(t));
  if (explicit.length > 0) return explicit.map((t) => ({ tool: t, explicit: true }));
  return tools
    .filter((t) => t.category === tool.category && t.slug !== tool.slug)
    .map((t) => ({ tool: t, explicit: false }));
}

/** Cheap relevance search over name, tags, category, features and description. */
export function searchTools(query: string, limit = 8): Tool[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const words = q.split(/\s+/).filter(Boolean);
  const scored = tools.map((tool) => {
    const category = (categoryById[tool.category]?.name ?? "").toLowerCase();
    const name = tool.name.toLowerCase();
    const haystack = [name, tool.tagline, category, ...tool.tags, ...tool.features, tool.description]
      .join(" ")
      .toLowerCase();
    let score = 0;
    for (const w of words) {
      if (name === q) score += 100;
      else if (name.startsWith(q)) score += 40;
      else if (name.includes(w)) score += 25;
      if (tool.tags.some((tag) => tag.toLowerCase().includes(w))) score += 12;
      if (category.includes(w)) score += 8;
      if (tool.features.some((f) => f.toLowerCase().includes(w))) score += 4;
      if (haystack.includes(w)) score += 1;
      else score -= 10;
    }
    if (tool.featured) score += 1;
    return { tool, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.tool);
}
