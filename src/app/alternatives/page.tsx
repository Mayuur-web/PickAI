import { Suspense } from "react";
import type { Metadata } from "next";
import { AlternativesFinder } from "@/components/alternatives-finder";

export const metadata: Metadata = {
  title: "AI Alternatives Finder",
  description: "Find AI alternatives with lower prices, better free access, open-source licenses or wider platform support.",
};

export default function AlternativesPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-16">
          <div className="card h-40 animate-pulse" />
        </div>
      }
    >
      <AlternativesFinder />
    </Suspense>
  );
}
