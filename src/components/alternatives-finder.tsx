"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, Plus, Shuffle } from "lucide-react";
import type { Tool } from "@/lib/types";
import { toolBySlug, tools } from "@/data/tools";
import { categories, categoryName } from "@/data/categories";
import { FREE_TYPE_LABELS, cn, formatPrice, lowestPaidPrice } from "@/lib/utils";
import { useAtlas, MAX_COMPARE } from "./providers";
import { ToolLogo } from "./tool-logo";

function buildReasons(selected: Tool, alt: Tool): string[] {
  const reasons: string[] = [];
  if (alt.category === selected.category) reasons.push("Similar functionality");
  else reasons.push("Similar use case");

  const selLow = lowestPaidPrice(selected.plans);
  const altLow = lowestPaidPrice(alt.plans);

  if (altLow === null && selLow !== null) {
    reasons.push("No paid plan needed");
  } else if (altLow !== null && selLow !== null && altLow < selLow) {
    reasons.push(`Lower price: saves ${formatPrice(selLow - altLow)}/mo`);
  } else if (altLow === null && selLow === null) {
    reasons.push("No paid plan");
  }

  if (alt.freeTypes.includes("open-source") && !selected.freeTypes.includes("open-source")) {
    reasons.push("Open source");
  }
  if (alt.freeTypes.length > 0 && selected.freeTypes.length === 0) {
    reasons.push("Better free access");
  } else if (alt.freeTypes.includes("completely-free") && !selected.freeTypes.includes("completely-free")) {
    reasons.push("Completely free to use");
  } else if (alt.freeTypes.length > selected.freeTypes.length) {
    reasons.push("More free access types");
  }

  const extraPlatforms = alt.platforms.filter((p) => !selected.platforms.includes(p));
  if (extraPlatforms.length > 0 && alt.category === selected.category) {
    reasons.push(`Also on ${extraPlatforms.slice(0, 2).join(", ")}`);
  }
  return [...new Set(reasons)];
}

function cost(t: Tool) {
  const l = lowestPaidPrice(t.plans);
  return l === null ? 0 : l;
}

export function AlternativesFinder() {
  const params = useSearchParams();
  const { ready, inCompare, toggleCompare, compare } = useAtlas();
  const initial = params.get("tool");
  const [slug, setSlug] = useState(initial && toolBySlug[initial] ? initial : "chatgpt");
  const [onlyAffordable, setOnlyAffordable] = useState(false);

  const selected = toolBySlug[slug] ?? tools[0];

  const candidates = useMemo(() => {
    const explicit = selected.alternatives.map((s) => toolBySlug[s]).filter((t): t is Tool => Boolean(t));
    const sameCategory = tools.filter((t) => t.category === selected.category);
    const seen = new Set<string>([selected.slug]);
    const merged: Tool[] = [];
    for (const t of [...explicit, ...sameCategory]) {
      if (seen.has(t.slug)) continue;
      seen.add(t.slug);
      merged.push(t);
    }

    const withReasons = merged.map((tool) => ({ tool, reasons: buildReasons(selected, tool) }));
    const filtered = onlyAffordable
      ? withReasons.filter(
          ({ tool }) =>
            cost(tool) < cost(selected) ||
            tool.freeTypes.length > selected.freeTypes.length ||
            tool.freeTypes.includes("open-source"),
        )
      : withReasons;

    return filtered.sort((a, b) => {
      const score = (x: (typeof withReasons)[number]) =>
        (x.tool.category === selected.category ? 2 : 0) +
        (cost(x.tool) < cost(selected) ? 1 : 0) +
        (x.tool.freeTypes.length > 0 ? 1 : 0);
      return score(b) - score(a) || cost(a.tool) - cost(b.tool) || a.tool.name.localeCompare(b.tool.name);
    });
  }, [selected, onlyAffordable]);

  const selLow = lowestPaidPrice(selected.plans);

  return (
    <div className="container-page py-10">
      <div className="max-w-3xl">
        <p className="eyebrow">AI Alternatives Finder</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Find a better alternative to any AI tool
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Choose a tool you already use. Lantern lists similar products from the directory and explains why each one
          may suit you: lower price, better free access, open source or wider platform support.
        </p>
      </div>

      {/* Selector */}
      <div className="card mt-6 p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <label htmlFor="alt-tool" className="mb-1.5 block text-xs font-semibold text-slate-300">
              Tool you want an alternative to
            </label>
            <select id="alt-tool" value={selected.slug} onChange={(e) => setSlug(e.target.value)} className="input">
              {categories.map((cat) => {
                const list = tools.filter((t) => t.category === cat.id);
                if (list.length === 0) return null;
                return (
                  <optgroup key={cat.id} label={cat.name}>
                    {list.map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {t.name}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          </div>
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-ink-2/60 px-4 py-3 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={onlyAffordable}
              onChange={(e) => setOnlyAffordable(e.target.checked)}
              className="h-4 w-4 accent-sky"
            />
            Only show cheaper or freer options
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-line bg-ink-2/50 p-4">
          <ToolLogo monogram={selected.monogram} tint={selected.logoTint} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-white">{selected.name}</h2>
              <span className="tag">{categoryName(selected.category)}</span>
            </div>
            <p className="mt-1 text-sm text-slate-400">{selected.tagline}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-white">
                {selLow === null ? "Free" : `From ${formatPrice(selLow)}/mo`}
              </span>
              {selected.freeTypes.length === 0 ? (
                <span className="text-slate-500">No free option</span>
              ) : (
                selected.freeTypes.map((ft) => (
                  <span key={ft} className="rounded-full border border-mint/25 bg-mint/10 px-2 py-0.5 text-[11px] text-mint">
                    {FREE_TYPE_LABELS[ft] ?? ft}
                  </span>
                ))
              )}
            </div>
          </div>
          <Link href={`/tools/${selected.slug}`} className="btn-ghost btn-sm">
            View profile
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Recommended alternatives</p>
          <h2 className="section-title mt-1.5">
            {candidates.length} alternative{candidates.length === 1 ? "" : "s"} to {selected.name}
          </h2>
        </div>
        <p className="text-xs text-slate-500">Sorted by match, price and free access.</p>
      </div>

      {candidates.length === 0 ? (
        <div className="card mt-6 flex flex-col items-center px-6 py-14 text-center">
          <Shuffle className="h-8 w-8 text-slate-600" />
          <h3 className="mt-4 text-lg font-bold text-white">No alternatives match this filter</h3>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Turn off &ldquo;Only show cheaper or freer options&rdquo; to see all {selected.name} alternatives.
          </p>
          <button type="button" onClick={() => setOnlyAffordable(false)} className="btn-primary mt-5">
            Show all alternatives
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {candidates.map(({ tool, reasons }) => {
            const low = lowestPaidPrice(tool.plans);
            const inCmp = ready && inCompare(tool.slug);
            const full = ready && compare.length >= MAX_COMPARE && !inCmp;
            return (
              <article key={tool.slug} className="card card-hover flex flex-col p-5">
                <div className="flex items-start gap-3">
                  <ToolLogo monogram={tool.monogram} tint={tool.logoTint} />
                  <div className="min-w-0 flex-1">
                    <Link href={`/tools/${tool.slug}`} className="block truncate text-base font-bold text-white hover:text-sky">
                      {tool.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-400">{categoryName(tool.category)}</p>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-white">
                    {low === null ? "Free" : `${formatPrice(low)}/mo`}
                  </span>
                </div>

                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-300">{tool.tagline}</p>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {reasons.map((r) => (
                    <li key={r} className="inline-flex items-center gap-1 rounded-full border border-mint/25 bg-mint/10 px-2 py-0.5 text-[11px] font-medium text-mint">
                      {r}
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-xs text-slate-500">
                  {tool.freeTypes.length > 0
                    ? `Free option: ${tool.freeTypes.map((ft) => FREE_TYPE_LABELS[ft] ?? ft).join(", ")}`
                    : "Paid plans only"}
                </p>

                <div className="mt-auto flex items-center justify-end gap-1.5 border-t border-line/70 pt-4">
                  <button
                    type="button"
                    onClick={() => toggleCompare(tool.slug)}
                    disabled={full}
                    className={cn("btn-ghost btn-sm", inCmp && "border-brand/70 bg-brand/15 text-sky")}
                  >
                    {inCmp ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    {inCmp ? "In compare" : "Compare"}
                  </button>
                  <Link href={`/tools/${tool.slug}`} className="btn-primary btn-sm">
                    Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
