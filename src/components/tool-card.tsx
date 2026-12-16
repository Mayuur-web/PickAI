"use client";

import Link from "next/link";
import { Check, Heart, Plus } from "lucide-react";
import type { Tool } from "@/lib/types";
import { categoryById } from "@/data/categories";
import { FREE_TYPE_LABELS, cn, formatPrice, lowestPaidPrice } from "@/lib/utils";
import { categoryStyle } from "@/lib/category-colors";
import { useAtlas, MAX_COMPARE } from "./providers";
import { ToolLogo } from "./tool-logo";

export function pricingSummary(tool: Tool) {
  const lowest = lowestPaidPrice(tool.plans);
  const hasFree = tool.freeTypes.length > 0;
  if (lowest === null) return { main: "Free", sub: hasFree ? "No paid plan" : "" };
  if (hasFree) return { main: `From ${formatPrice(lowest)}/mo`, sub: "Free option available" };
  return { main: `From ${formatPrice(lowest)}/mo`, sub: "Paid plans only" };
}

export function ToolCard({ tool }: { tool: Tool }) {
  const { isFavorite, toggleFavorite, inCompare, toggleCompare, compare, ready } = useAtlas();
  const fav = ready && isFavorite(tool.slug);
  const inCmp = ready && inCompare(tool.slug);
  const cmpFull = ready && compare.length >= MAX_COMPARE && !inCmp;
  const price = pricingSummary(tool);
  const category = categoryById[tool.category];
  const style = categoryStyle(tool.category);

  return (
    <article className="card card-hover flex flex-col p-5">
      <div className="flex items-start gap-3">
        <ToolLogo monogram={tool.monogram} tint={tool.logoTint} />
        <div className="min-w-0 flex-1">
          <Link href={`/tools/${tool.slug}`} className="block truncate text-base font-bold text-white hover:text-sky">
            {tool.name}
          </Link>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
            <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", style.dot)} />
            {category?.short ?? tool.category}
          </p>
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(tool.slug)}
          aria-label={fav ? `Remove ${tool.name} from favourites` : `Save ${tool.name} to favourites`}
          aria-pressed={fav}
          className={cn(
            "cursor-pointer rounded-lg p-1.5 transition",
            fav ? "bg-rose-500/15 text-rose-400" : "text-slate-500 hover:bg-white/5 hover:text-rose-300",
          )}
        >
          <Heart className={cn("h-4 w-4", fav && "fill-current")} />
        </button>
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-300">{tool.tagline}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {tool.freeTypes.slice(0, 2).map((ft) => (
          <span
            key={ft}
            className="inline-flex items-center rounded-full border border-mint/25 bg-mint/10 px-2 py-0.5 text-[11px] font-medium text-mint"
          >
            {FREE_TYPE_LABELS[ft] ?? ft}
          </span>
        ))}
        {tool.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between gap-2 border-t border-line/70 pt-4">
          <p className="whitespace-nowrap text-sm font-bold text-white">{price.main}</p>
          <p className="whitespace-nowrap text-[11px] text-slate-500">{price.sub}</p>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleCompare(tool.slug)}
            disabled={cmpFull}
            title={cmpFull ? `You can compare up to ${MAX_COMPARE} tools` : undefined}
            className={cn(
              "btn-ghost btn-sm flex-1",
              inCmp && "border-brand/70 bg-brand/15 text-sky",
            )}
          >
            {inCmp ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            Compare
          </button>
          <Link href={`/tools/${tool.slug}`} className="btn-primary btn-sm flex-1">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
