import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    id: "chat",
    name: "AI Chatbots and Research",
    short: "Chatbots",
    description: "General assistants, answer engines and research notebooks for questions, writing and analysis.",
  },
  {
    id: "image",
    name: "AI Image Generation",
    short: "Image",
    description: "Generate, edit and upscale images from text prompts or reference pictures.",
  },
  {
    id: "video",
    name: "AI Video Generation",
    short: "Video",
    description: "Text-to-video, avatar videos and AI-assisted video production.",
  },
  {
    id: "audio",
    name: "AI Audio and Voice",
    short: "Audio",
    description: "Text-to-speech, voice cloning, music generation and transcription.",
  },
  {
    id: "code",
    name: "AI Coding and Development",
    short: "Coding",
    description: "Code completion, AI editors, agents and app builders for developers.",
  },
  {
    id: "writing",
    name: "AI Writing and Content Creation",
    short: "Writing",
    description: "Copywriting, editing, grammar checks and long-form content support.",
  },
  {
    id: "productivity",
    name: "AI Productivity",
    short: "Productivity",
    description: "Notes, presentations and meeting notes with AI built in.",
  },
  {
    id: "automation",
    name: "AI Automation and Agents",
    short: "Automation",
    description: "Workflow builders and agents that connect apps and run tasks.",
  },
  {
    id: "education",
    name: "AI Education",
    short: "Education",
    description: "Tutors, study helpers and language learning with AI.",
  },
  {
    id: "business",
    name: "AI Business Applications",
    short: "Business",
    description: "Assistants for teams, meetings, sales and enterprise workflows.",
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<string, Category>;

export function categoryName(id: string) {
  return categoryById[id]?.name ?? id;
}
