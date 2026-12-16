import type { Review } from "@/lib/types";

/** Seed community reviews. User reviews are kept in the browser for this MVP. */
export const seedReviews: Review[] = [
  { id: "r1", toolSlug: "chatgpt", author: "Maya R.", rating: 5, title: "Best all-round assistant", body: "The free plan covers most of my daily writing and research work. Web search with links is very useful.", date: "2026-11-18" },
  { id: "r2", toolSlug: "chatgpt", author: "Daniel K.", rating: 4, title: "Good, but limits add up", body: "Image generation is great, but the daily caps on the advanced model are easy to hit.", date: "2026-10-27" },
  { id: "r3", toolSlug: "claude", author: "Priya N.", rating: 5, title: "Excellent for long documents", body: "I upload 80-page reports and ask questions across all of them. The answers stay careful and cited.", date: "2026-11-30" },
  { id: "r4", toolSlug: "gemini", author: "Tomas L.", rating: 4, title: "Strong research, tools vary by country", body: "Deep Research reports save hours. Video features were not available in my region at first.", date: "2026-11-05" },
  { id: "r5", toolSlug: "midjourney", author: "Sofia A.", rating: 5, title: "Best image quality", body: "No free plan, but the quality is worth it for client work. The web editor is much easier than Discord.", date: "2026-11-12" },
  { id: "r6", toolSlug: "stable-diffusion", author: "Rahul V.", rating: 4, title: "Free and flexible", body: "Runs on my home GPU with no subscription. Setup takes an evening, but the control is unmatched.", date: "2026-10-19" },
  { id: "r7", toolSlug: "cursor", author: "Ines P.", rating: 5, title: "Fast for real projects", body: "The agent edits several files and explains the changes. Pro is fair value for daily use.", date: "2026-11-22" },
  { id: "r8", toolSlug: "github-copilot", author: "Kenji T.", rating: 4, title: "Free tier is useful", body: "The free completions cover small projects. The student pack made Pro free for my whole degree.", date: "2026-10-30" },
  { id: "r9", toolSlug: "elevenlabs", author: "Laura M.", rating: 5, title: "Natural voices", body: "The free monthly credits are enough to test voiceovers. Starter at $5 is cheap for commercial use.", date: "2026-11-15" },
  { id: "r10", toolSlug: "suno", author: "Omar H.", rating: 4, title: "Fun and fast", body: "Daily free credits make it easy to test ideas. Paid plan is needed if you want to publish songs.", date: "2026-11-08" },
  { id: "r11", toolSlug: "notion-ai", author: "Grace W.", rating: 4, title: "Great if your work lives in Notion", body: "AI search across pages is handy. The extra cost for the Business plan is the main drawback.", date: "2026-11-01" },
  { id: "r12", toolSlug: "n8n", author: "Felix B.", rating: 5, title: "Self-hosting is a win", body: "We run it on our own server and keep all data inside. AI nodes are good for simple support workflows.", date: "2026-11-25" },
  { id: "r13", toolSlug: "notebooklm", author: "Ana C.", rating: 5, title: "Perfect study tool", body: "Audio overviews help me review papers on my commute. Answers link back to the exact source.", date: "2026-12-02" },
  { id: "r14", toolSlug: "grammarly", author: "Sam D.", rating: 4, title: "Solid everyday editor", body: "The free checks catch most errors. I upgraded for rewrites and use it in every browser window.", date: "2026-11-20" },
];
