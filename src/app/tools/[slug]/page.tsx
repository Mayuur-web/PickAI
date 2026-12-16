import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tools, toolBySlug } from "@/data/tools";
import { ToolDetail } from "@/components/tool-detail";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = toolBySlug[slug];
  if (!tool) return { title: "Tool not found" };
  return {
    title: `${tool.name} — Pricing, Features and Alternatives`,
    description: tool.tagline,
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = toolBySlug[slug];
  if (!tool) notFound();
  return <ToolDetail slug={slug} />;
}
