"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Filter, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { FreeAccessType, Tool } from "@/lib/types";
import { tools, searchTools } from "@/data/tools";
import { categories } from "@/data/categories";
import { FREE_TYPE_LABELS, cn, lowestPaidPrice } from "@/lib/utils";
import { ToolCard } from "./tool-card";

const PLATFORMS = ["Web", "Windows", "macOS", "Linux", "iOS", "Android", "API", "Self-hosted"];
const SORTS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Lowest price first" },
  { value: "free-first", label: "Most free access" },
  { value: "name", label: "Name A to Z" },
];

function priceRank(tool: Tool) {
  const lowest = lowestPaidPrice(tool.plans);
  return lowest === null ? 0 : lowest;
}

export function ToolsExplorer() {
  const router = useRouter();
  const params = useSearchParams();

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "all");
  const [free, setFree] = useState(params.get("free") ?? "any");
  const [price, setPrice] = useState(params.get("price") ?? "any");
  const [platform, setPlatform] = useState(params.get("platform") ?? "any");
  const [sort, setSort] = useState(params.get("sort") ?? "recommended");

  useEffect(() => {
    const sp = new URLSearchParams();
    if (query.trim()) sp.set("q", query.trim());
    if (category !== "all") sp.set("category", category);
    if (free !== "any") sp.set("free", free);
    if (price !== "any") sp.set("price", price);
    if (platform !== "any") sp.set("platform", platform);
    if (sort !== "recommended") sp.set("sort", sort);
    const qs = sp.toString();
    router.replace(qs ? `/tools?${qs}` : "/tools", { scroll: false });
  }, [query, category, free, price, platform, sort, router]);

  const activeFilters =
    (category !== "all" ? 1 : 0) +
    (free !== "any" ? 1 : 0) +
    (price !== "any" ? 1 : 0) +
    (platform !== "any" ? 1 : 0);

  const results = useMemo(() => {
    const q = query.trim();
    const matches = q ? new Set(searchTools(q, tools.length).map((t) => t.slug)) : null;

    const list = tools.filter((t) => {
      if (category !== "all" && t.category !== category) return false;
      if (free === "1" && t.freeTypes.length === 0) return false;
      if (free === "none" && t.freeTypes.length > 0) return false;
      if (free !== "any" && free !== "1" && free !== "none" && !t.freeTypes.includes(free as FreeAccessType)) {
        return false;
      }
      if (platform !== "any" && !t.platforms.some((p) => p.toLowerCase() === platform.toLowerCase())) return false;
      const lowest = lowestPaidPrice(t.plans);
      if (price === "nopaid" && lowest !== null) return false;
      if (price === "under10" && !(lowest === null || lowest <= 10)) return false;
      if (price === "under20" && !(lowest === null || lowest <= 20)) return false;
      if (price === "under50" && !(lowest === null || lowest <= 50)) return false;
      if (matches && !matches.has(t.slug)) return false;
      return true;
    });

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => priceRank(a) - priceRank(b) || a.name.localeCompare(b.name));
    else if (sort === "free-first") sorted.sort((a, b) => b.freeTypes.length - a.freeTypes.length || a.name.localeCompare(b.name));
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name.localeCompare(b.name));
    return sorted;
  }, [query, category, free, price, platform, sort]);

  function clearFilters() {
    setQuery("");
    setCategory("all");
    setFree("any");
    setPrice("any");
    setPlatform("any");
    setSort("recommended");
  }

  return (
    <div className="container-page py-10">
      <div className="max-w-3xl">
        <p className="eyebrow">AI Tools Discovery</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">AI tools directory</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Search {tools.length} AI products by name, task or category. Filter by pricing, free access and supported
          platforms. Add tools to the comparison tray to compare them side by side.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[270px_1fr]">
        {/* Filters */}
        <aside className="card h-fit p-5 lg:sticky lg:top-20">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <SlidersHorizontal className="h-4 w-4 text-sky" />
              Filters
              {activeFilters > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-on-brand">
                  {activeFilters}
                </span>
              )}
            </h2>
            {(activeFilters > 0 || query) && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex cursor-pointer items-center gap-1 text-xs text-slate-400 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="filter-category" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Category
              </label>
              <select id="filter-category" value={category} onChange={(e) => setCategory(e.target.value)} className="input">
                <option value="all">All categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-free" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Free access
              </label>
              <select id="filter-free" value={free} onChange={(e) => setFree(e.target.value)} className="input">
                <option value="any">Any</option>
                <option value="1">Has a free option</option>
                <option value="none">Paid plans only</option>
                {Object.entries(FREE_TYPE_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-price" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Entry price
              </label>
              <select id="filter-price" value={price} onChange={(e) => setPrice(e.target.value)} className="input">
                <option value="any">Any price</option>
                <option value="nopaid">No paid plan</option>
                <option value="under10">Under $10 / month</option>
                <option value="under20">Under $20 / month</option>
                <option value="under50">Under $50 / month</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-platform" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Platform
              </label>
              <select id="filter-platform" value={platform} onChange={(e) => setPlatform(e.target.value)} className="input">
                <option value="any">Any platform</option>
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <p className="flex items-start gap-2 rounded-xl border border-line bg-ink-2/60 p-3 text-xs leading-relaxed text-slate-400">
              <Filter className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky" />
              Prices are monthly USD entry prices. Free options may have daily or monthly limits.
            </p>
          </div>
        </aside>

        {/* Results */}
        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, task or feature..."
                aria-label="Search tools"
                className="input pl-9"
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-slate-400">
                <span className="font-bold text-white">{results.length}</span>{" "}
                {results.length === 1 ? "tool" : "tools"}
                {query.trim() && (
                  <>
                    {" "}for <span className="text-sky">&ldquo;{query.trim()}&rdquo;</span>
                  </>
                )}
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort tools"
                className="input w-auto py-2 text-xs"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {activeFilters > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {category !== "all" && (
                <button type="button" onClick={() => setCategory("all")} className={cn("chip chip-active")}>
                  {categories.find((c) => c.id === category)?.name ?? category} ✕
                </button>
              )}
              {free !== "any" && (
                <button type="button" onClick={() => setFree("any")} className="chip chip-active">
                  {free === "1" ? "Has free option" : free === "none" ? "Paid only" : FREE_TYPE_LABELS[free] ?? free} ✕
                </button>
              )}
              {price !== "any" && (
                <button type="button" onClick={() => setPrice("any")} className="chip chip-active">
                  {price === "nopaid" ? "No paid plan" : price === "under10" ? "Under $10/mo" : price === "under20" ? "Under $20/mo" : "Under $50/mo"} ✕
                </button>
              )}
              {platform !== "any" && (
                <button type="button" onClick={() => setPlatform("any")} className="chip chip-active">
                  {platform} ✕
                </button>
              )}
            </div>
          )}

          {results.length > 0 ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {results.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="card mt-6 flex flex-col items-center px-6 py-16 text-center">
              <Search className="h-8 w-8 text-slate-600" />
              <h2 className="mt-4 text-lg font-bold text-white">No tools match these filters</h2>
              <p className="mt-2 max-w-md text-sm text-slate-400">
                Try a different keyword, or clear the filters to see all {tools.length} tools.
              </p>
              <button type="button" onClick={clearFilters} className="btn-primary mt-5">
                <RotateCcw className="h-4 w-4" />
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
