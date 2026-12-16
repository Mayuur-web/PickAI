import { Suspense } from "react";
import type { Metadata } from "next";
import { CompareClient } from "@/components/compare-client";

export const metadata: Metadata = {
  title: "Compare AI Tools",
  description: "Compare AI tools side by side: features, plans, free tiers, usage limits, export options and commercial terms.",
};

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-16">
          <div className="card h-40 animate-pulse" />
        </div>
      }
    >
      <CompareClient />
    </Suspense>
  );
}
