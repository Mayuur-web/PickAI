import { Suspense } from "react";
import type { Metadata } from "next";
import { DealsClient } from "@/components/deals-client";

export const metadata: Metadata = {
  title: "AI Deals and Offers",
  description: "Student discounts, startup programs, signup credits, promotional trials and annual savings for AI tools.",
};

export default function DealsPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-16">
          <div className="card h-40 animate-pulse" />
        </div>
      }
    >
      <DealsClient />
    </Suspense>
  );
}
