import type { Metadata } from "next";
import Link from "next/link";
import { Gift } from "lucide-react";
import type { FreeAccessType } from "@/lib/types";
import { tools } from "@/data/tools";
import { FREE_TYPE_DESCRIPTIONS, FREE_TYPE_LABELS } from "@/lib/utils";
import { ToolCard } from "@/components/tool-card";

export const metadata: Metadata = {
  title: "Free AI Finder",
  description:
    "Find free AI tools by access type: completely free, freemium, free credits, free trial, open source and free without signup.",
};

const ORDER: FreeAccessType[] = [
  "completely-free",
  "freemium",
  "free-credits",
  "free-trial",
  "open-source",
  "free-no-signup",
];

export default function FreePage() {
  const groups = ORDER.map((type) => ({
    type,
    label: FREE_TYPE_LABELS[type],
    description: FREE_TYPE_DESCRIPTIONS[type],
    list: tools.filter((t) => t.freeTypes.includes(type)),
  }));

  return (
    <div className="container-page py-10">
      <div className="max-w-3xl">
        <p className="eyebrow">Free AI Finder</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Find AI tools you can use for free
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          &ldquo;Free&rdquo; can mean many things. Lantern sorts every free option into six clear types, so you can see
          what is truly free, what has limits, and what is only a short trial. A tool can appear under more than one
          type.
        </p>
      </div>

      {/* Jump links */}
      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Free access types">
        {groups.map((g) => (
          <a key={g.type} href={`#${g.type}`} className="chip">
            <Gift className="h-3 w-3 text-mint" />
            {g.label}
            <span className="text-slate-500">({g.list.length})</span>
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-14">
        {groups.map((g) => (
          <section key={g.type} id={g.type} className="scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
              <div>
                <h2 className="text-xl font-bold text-white sm:text-2xl">{g.label}</h2>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-400">{g.description}</p>
              </div>
              <span className="text-sm text-slate-400">
                <span className="font-bold text-white">{g.list.length}</span> {g.list.length === 1 ? "tool" : "tools"}
              </span>
            </div>

            {g.list.length === 0 ? (
              <p className="mt-5 rounded-xl border border-line bg-panel/50 p-5 text-sm text-slate-400">
                No tools in the directory are currently tagged as {g.label.toLowerCase()}.{" "}
                <Link href="/tools" className="link">Browse all tools</Link>.
              </p>
            ) : (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.list.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      <p className="mt-12 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-relaxed text-amber-100/80">
        Free plans change often. Check the product profile for limits, or open the official pricing page linked from
        each tool before you rely on free access for important work.
      </p>
    </div>
  );
}
