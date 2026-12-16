"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitCompareArrows, X } from "lucide-react";
import { toolBySlug } from "@/data/tools";
import { useAtlas } from "./providers";

export function CompareTray() {
  const pathname = usePathname();
  const { compare, removeFromCompare, clearCompare, ready } = useAtlas();

  if (!ready || compare.length === 0 || pathname === "/compare") return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 lg:pl-[256px]">
      <div className="pointer-events-auto flex max-w-full items-center gap-2 rounded-2xl border border-line bg-panel px-3 py-2.5 shadow-2xl shadow-black/25 sm:gap-3 sm:px-4">
        <GitCompareArrows className="hidden h-4 w-4 shrink-0 text-sky sm:block" />
        <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto">
          {compare.map((slug) => {
            const tool = toolBySlug[slug];
            if (!tool) return null;
            return (
              <span
                key={slug}
                className="flex items-center gap-1 rounded-lg border border-line bg-ink-2 px-2 py-1 text-xs font-medium text-slate-200"
              >
                {tool.name}
                <button
                  type="button"
                  onClick={() => removeFromCompare(slug)}
                  aria-label={`Remove ${tool.name} from comparison`}
                  className="cursor-pointer rounded text-slate-500 hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            );
          })}
        </div>
        <Link href="/compare" className="btn-primary btn-sm shrink-0 whitespace-nowrap">
          Compare ({compare.length})
        </Link>
        <button
          type="button"
          onClick={clearCompare}
          className="hidden shrink-0 cursor-pointer text-xs text-slate-500 hover:text-white sm:block"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
