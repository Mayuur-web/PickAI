import { Suspense } from "react";
import type { Metadata } from "next";
import { StackBuilder } from "@/components/stack-builder";

export const metadata: Metadata = {
  title: "AI Stack Builder",
  description: "Create collections of AI tools for a workflow and share them with a link.",
};

export default function StacksPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-16">
          <div className="card h-40 animate-pulse" />
        </div>
      }
    >
      <StackBuilder />
    </Suspense>
  );
}
