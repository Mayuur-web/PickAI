"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ExternalLink, GitCompareArrows, Plus, X } from "lucide-react";
import type { Tool } from "@/lib/types";
import { featuredTools, tools, toolBySlug } from "@/data/tools";
import { categoryName } from "@/data/categories";
import { FREE_TYPE_LABELS, cn, formatDate, formatPrice, lowestPaidPrice } from "@/lib/utils";
import { useAtlas, MAX_COMPARE } from "./providers";
import { ToolLogo } from "./tool-logo";

interface Row {
  label: string;
  value: (t: Tool) => string;
  render?: (t: Tool) => React.ReactNode;
}

const ROWS: Row[] = [
  {
    label: "Category",
    value: (t) => categoryName(t.category),
    render: (t) => (
      <Link href={`/tools?category=${t.category}`} className="link">
        {categoryName(t.category)}
      </Link>
    ),
  },
  {
    label: "Starting price",
    value: (t) => {
      const l = lowestPaidPrice(t.plans);
      return l === null ? "Free" : `$${l}`;
    },
    render: (t) => {
      const l = lowestPaidPrice(t.plans);
      return <span className="font-bold text-white">{l === null ? "Free" : `${formatPrice(l)}/mo`}</span>;
    },
  },
  {
    label: "Free access",
    value: (t) => [...t.freeTypes].sort().join(",") || "none",
    render: (t) =>
      t.freeTypes.length === 0 ? (
        <span className="text-slate-500">No free option</span>
      ) : (
        <span className="flex flex-wrap gap-1.5">
          {t.freeTypes.map((ft) => (
            <span key={ft} className="inline-flex items-center rounded-full border border-mint/25 bg-mint/10 px-2 py-0.5 text-[11px] font-medium text-mint">
              {FREE_TYPE_LABELS[ft] ?? ft}
            </span>
          ))}
        </span>
      ),
  },
  {
    label: "Free tier details",
    value: (t) => (t.freeTier ? `${t.freeTier.summary} ${t.freeTier.limits}` : "No free tier"),
    render: (t) =>
      t.freeTier ? (
        <>
          <p>{t.freeTier.summary}</p>
          <p className="mt-1 text-xs text-slate-400">{t.freeTier.limits}</p>
        </>
      ) : (
        <span className="text-slate-500">No free tier</span>
      ),
  },
  {
    label: "Plans",
    value: (t) => t.plans.map((p) => `${p.name}:${p.price ?? "custom"}`).join("|"),
    render: (t) => (
      <ul className="space-y-1.5">
        {t.plans.map((p) => (
          <li key={p.name} className="flex items-baseline justify-between gap-3 border-b border-line/40 pb-1.5 last:border-0 last:pb-0">
            <span className="text-slate-300">{p.name}</span>
            <span className="shrink-0 text-right">
              <span className="font-semibold text-white">{formatPrice(p.price)}</span>
              <span className="block text-[10px] text-slate-500">{p.billingNote}</span>
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  { label: "Usage limits", value: (t) => t.usageLimits },
  { label: "Export capabilities", value: (t) => t.exportCapabilities },
  { label: "Commercial use", value: (t) => t.commercialUse },
  {
    label: "Supported platforms",
    value: (t) => [...t.platforms].sort().join(", "),
    render: (t) => (
      <span className="flex flex-wrap gap-1.5">
        {t.platforms.map((p) => (
          <span key={p} className="tag">{p}</span>
        ))}
      </span>
    ),
  },
  { label: "Restrictions", value: (t) => t.restrictions },
  {
    label: "Key features",
    value: (t) => [...t.features].sort().join("|"),
    render: (t) => (
      <ul className="space-y-1 text-xs leading-relaxed">
        {t.features.map((f) => (
          <li key={f} className="flex gap-1.5">
            <span className="text-sky">•</span>
            {f}
          </li>
        ))}
      </ul>
    ),
  },
  {
    label: "Last verified",
    value: (t) => t.verifiedAt,
    render: (t) => <span className="text-slate-400">{formatDate(t.verifiedAt)}</span>,
  },
  {
    label: "Official website",
    value: (t) => t.website,
    render: (t) => (
      <span className="flex flex-col gap-1.5">
        <a href={t.website} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 break-all text-xs">
          {t.website.replace(/^https?:\/\//, "")}
          <ExternalLink className="h-3 w-3 shrink-0" />
        </a>
        <Link href={`/tools/${t.slug}`} className="text-xs font-semibold text-slate-300 hover:text-white">
          Open full profile →
        </Link>
      </span>
    ),
  },
];

export function CompareClient() {
  const params = useSearchParams();
  const { ready, compare, toggleCompare, removeFromCompare, clearCompare } = useAtlas();
  const [pick, setPick] = useState("");
  const [merged, setMerged] = useState(false);

  useEffect(() => {
    if (!ready || merged) return;
    const raw = params.get("tools");
    if (raw) {
      raw
        .split(",")
        .map((s) => s.trim())
        .filter((s) => Boolean(toolBySlug[s]))
        .slice(0, MAX_COMPARE)
        .forEach((slug) => {
          if (!compare.includes(slug)) toggleCompare(slug);
        });
    }
    setMerged(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const selected = compare.map((s) => toolBySlug[s]).filter((t): t is Tool => Boolean(t));
  const available = tools.filter((t) => !compare.includes(t.slug));
  const full = compare.length >= MAX_COMPARE;
  const suggestions = featuredTools.filter((t) => !compare.includes(t.slug)).slice(0, 6);

  function addPicked() {
    if (!pick || full) return;
    toggleCompare(pick);
    setPick("");
  }

  return (
    <div className="container-page py-10">
      <div className="max-w-3xl">
        <p className="eyebrow">AI Comparison Engine</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Compare AI tools side by side</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Select up to {MAX_COMPARE} tools to compare features, plans, free tiers, usage limits, export options and
          commercial terms. Rows marked <span className="font-semibold text-amber-300">Differs</span> show where the
          tools are not the same.
        </p>
      </div>

      {/* Picker */}
      <div className="card mt-6 p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="flex-1">
            <label htmlFor="compare-pick" className="mb-1.5 block text-xs font-semibold text-slate-300">
              Add a tool to the comparison ({compare.length}/{MAX_COMPARE})
            </label>
            <select id="compare-pick" value={pick} onChange={(e) => setPick(e.target.value)} className="input" disabled={full}>
              <option value="">{full ? "Comparison is full. Remove a tool to add another." : "Choose a tool..."}</option>
              {available.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.name} — {categoryName(t.category)}
                </option>
              ))}
            </select>
          </div>
          <button type="button" onClick={addPicked} disabled={!pick || full} className="btn-primary md:w-32">
            <Plus className="h-4 w-4" />
            Add tool
          </button>
          {selected.length > 0 && (
            <button type="button" onClick={clearCompare} className="btn-ghost md:w-32">
              Clear all
            </button>
          )}
        </div>

        {!full && suggestions.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">Quick add:</span>
            {suggestions.map((t) => (
              <button key={t.slug} type="button" onClick={() => toggleCompare(t.slug)} className="chip">
                <Plus className="h-3 w-3" />
                {t.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {!ready ? (
        <div className="card mt-6 h-48 animate-pulse" />
      ) : selected.length === 0 ? (
        <div className="card mt-6 flex flex-col items-center px-6 py-16 text-center">
          <GitCompareArrows className="h-9 w-9 text-slate-600" />
          <h2 className="mt-4 text-lg font-bold text-white">No tools selected yet</h2>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Pick a tool above, or add tools from the directory. Your selection is saved in this browser.
          </p>
          <Link href="/tools" className="btn-primary mt-5">
            Browse AI tools
          </Link>
        </div>
      ) : (
        <>
          {selected.length === 1 && (
            <p className="mt-5 rounded-xl border border-line bg-panel/60 px-4 py-3 text-sm text-slate-300">
              Add at least one more tool to see the side-by-side comparison and highlighted differences.
            </p>
          )}

          <div className="card mt-5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-ink-2/80">
                    <th scope="col" className="sticky left-0 z-10 w-44 min-w-44 border-r border-line bg-ink-2 p-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Comparison
                    </th>
                    {selected.map((t) => (
                      <th key={t.slug} scope="col" className="min-w-[240px] p-4 align-top font-normal">
                        <div className="flex items-start justify-between gap-2">
                          <Link href={`/tools/${t.slug}`} className="flex items-center gap-2.5">
                            <ToolLogo monogram={t.monogram} tint={t.logoTint} size="sm" />
                            <span className="text-base font-bold text-white hover:text-sky">{t.name}</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCompare(t.slug)}
                            aria-label={`Remove ${t.name} from comparison`}
                            className="cursor-pointer rounded-lg p-1 text-slate-500 hover:bg-white/5 hover:text-white"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => {
                    const values = selected.map((t) => row.value(t));
                    const differs = new Set(values).size > 1;
                    return (
                      <tr key={row.label} className="border-b border-line/60 last:border-0">
                        <th scope="row" className="sticky left-0 z-10 border-r border-line bg-panel p-4 align-top text-xs font-semibold text-slate-300">
                          {row.label}
                          {differs && (
                            <span className="mt-1.5 flex items-center gap-1.5 text-[10px] font-medium text-amber-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                              Differs
                            </span>
                          )}
                        </th>
                        {selected.map((t) => (
                          <td key={t.slug} className={cn("p-4 align-top leading-relaxed text-slate-300", differs && "bg-amber-400/[0.04]")}>
                            {row.render ? row.render(t) : row.value(t)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Comparison data comes from each tool&apos;s verified record. Prices are monthly USD entry prices. Always
            confirm current terms on the provider&apos;s official page.
          </p>
        </>
      )}
    </div>
  );
}
