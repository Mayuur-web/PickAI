import { Suspense } from "react";
import type { Metadata } from "next";
import { ToolsExplorer } from "@/components/tools-explorer";

export const metadata: Metadata = {
  title: "AI Tools Directory",
  description:
    "Search and filter AI tools by category, pricing, free access and platform. Compare features and plans side by side.",
};

export default function ToolsPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-16">
          <div className="card h-40 animate-pulse" />
        </div>
      }
    >
      <ToolsExplorer />
    </Suspense>
  );
}
