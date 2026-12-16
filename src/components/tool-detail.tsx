"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ExternalLink,
  Heart,
  Info,
  Lock,
  MessageSquarePlus,
  Plus,
  ShieldCheck,
  Star,
  TrendingDown,
} from "lucide-react";
import { toolBySlug, getAlternatives } from "@/data/tools";
import { categoryById } from "@/data/categories";
import { offers } from "@/data/offers";
import { seedReviews } from "@/data/reviews";
import {
  FREE_TYPE_DESCRIPTIONS,
  FREE_TYPE_LABELS,
  cn,
  formatDate,
  formatPrice,
  lowestPaidPrice,
} from "@/lib/utils";
import { useAtlas, MAX_COMPARE } from "./providers";
import { ToolLogo } from "./tool-logo";
import { ToolCard, pricingSummary } from "./tool-card";

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={cn("h-3.5 w-3.5", n <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-slate-600")}
        />
      ))}
    </span>
  );
}

export function ToolDetail({ slug }: { slug: string }) {
  const tool = toolBySlug[slug];
  const { ready, isFavorite, toggleFavorite, inCompare, toggleCompare, compare, reviews, addReview } = useAtlas();

  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toolReviews = useMemo(
    () =>
      [...reviews.filter((r) => r.toolSlug === slug), ...seedReviews.filter((r) => r.toolSlug === slug)].sort((a, b) =>
        b.date.localeCompare(a.date),
      ),
    [reviews, slug],
  );
  const avgRating = toolReviews.length
    ? toolReviews.reduce((sum, r) => sum + r.rating, 0) / toolReviews.length
    : 0;

  if (!tool) return null;

  const category = categoryById[tool.category];
  const fav = ready && isFavorite(slug);
  const inCmp = ready && inCompare(slug);
  const cmpFull = ready && compare.length >= MAX_COMPARE && !inCmp;
  const price = pricingSummary(tool);
  const lowest = lowestPaidPrice(tool.plans);
  const alternatives = getAlternatives(tool);
  const toolOffers = offers.filter((o) => o.toolSlug === slug);

  function submitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !body.trim()) return;
    addReview({ toolSlug: slug, author: author.trim(), rating, title: title.trim(), body: body.trim() });
    setAuthor("");
    setRating(5);
    setTitle("");
    setBody("");
    setSubmitted(true);
  }

  const terms = [
    { label: "Usage limits", value: tool.usageLimits },
    { label: "Export capabilities", value: tool.exportCapabilities },
    { label: "Commercial use", value: tool.commercialUse },
    { label: "Restrictions", value: tool.restrictions },
  ];

  return (
    <div className="container-page py-8">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-white">Home</Link>
        <span>/</span>
        <Link href="/tools" className="hover:text-white">Tools</Link>
        <span>/</span>
        <Link href={`/tools?category=${tool.category}`} className="hover:text-white">
          {category?.name ?? tool.category}
        </Link>
        <span>/</span>
        <span className="text-slate-200">{tool.name}</span>
      </nav>

      <Link href="/tools" className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to all tools
      </Link>

      {/* Header */}
      <section className="card mt-4 p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            <ToolLogo monogram={tool.monogram} tint={tool.logoTint} size="lg" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-white">{tool.name}</h1>
                {toolOffers.length > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                    <TrendingDown className="h-3 w-3" />
                    {toolOffers.length} offer{toolOffers.length > 1 ? "s" : ""}
                  </span>
                )}
              </div>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">{tool.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Link href={`/tools?category=${tool.category}`} className="tag hover:border-brand/60 hover:text-white">
                  {category?.name ?? tool.category}
                </Link>
                {tool.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              {toolReviews.length > 0 && (
                <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                  <Stars value={avgRating} />
                  <span className="font-semibold text-white">{avgRating.toFixed(1)}</span>
                  <span>from {toolReviews.length} review{toolReviews.length > 1 ? "s" : ""}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 lg:max-w-xs lg:justify-end">
            <a href={tool.website} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Visit official website
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => toggleFavorite(slug)}
              aria-pressed={fav}
              className={cn("btn-ghost", fav && "border-rose-400/50 bg-rose-500/10 text-rose-300")}
            >
              <Heart className={cn("h-4 w-4", fav && "fill-current")} />
              {fav ? "Saved" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => toggleCompare(slug)}
              disabled={cmpFull}
              title={cmpFull ? `You can compare up to ${MAX_COMPARE} tools` : undefined}
              className={cn("btn-ghost", inCmp && "border-brand/70 bg-brand/15 text-sky")}
            >
              {inCmp ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {inCmp ? "In comparison" : "Compare"}
            </button>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Main column */}
        <div className="min-w-0 space-y-6">
          <section className="card p-6">
            <h2 className="text-lg font-bold text-white">About {tool.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{tool.description}</p>

            <h3 className="mt-6 text-sm font-bold text-white">Key features</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {tool.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                  {f}
                </li>
              ))}
            </ul>
          </section>

          {/* Free tier */}
          <section className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-white">Free access</h2>
              <Link href="/free" className="text-xs font-semibold text-sky hover:text-white">
                How free types work
              </Link>
            </div>

            {tool.freeTypes.length === 0 ? (
              <div className="mt-3 flex items-start gap-3 rounded-xl border border-line bg-ink-2/60 p-4">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <div>
                  <p className="text-sm font-semibold text-slate-200">No free plan for this tool</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {tool.name} is paid-only. Check the{" "}
                    <Link href="/alternatives" className="link">Alternatives Finder</Link> for tools with free access.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tool.freeTypes.map((ft) => (
                    <span
                      key={ft}
                      className="inline-flex items-center rounded-full border border-mint/25 bg-mint/10 px-2.5 py-1 text-xs font-medium text-mint"
                    >
                      {FREE_TYPE_LABELS[ft] ?? ft}
                    </span>
                  ))}
                </div>
                {tool.freeTier ? (
                  <div className="mt-4 rounded-xl border border-mint/20 bg-mint/5 p-4">
                    <p className="text-sm font-semibold text-white">{tool.freeTier.summary}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{tool.freeTier.limits}</p>
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-slate-400">
                    {tool.freeTypes.map((ft) => FREE_TYPE_DESCRIPTIONS[ft]).join(" ")}
                  </p>
                )}
                <p className="mt-3 text-xs text-slate-500">Free-tier details can change. Confirm limits on the official pricing page.</p>
              </>
            )}
          </section>

          {/* Plans */}
          <section className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-white">Pricing and plans</h2>
              <span className="text-xs text-slate-400">
                {price.main} · {tool.plans.some((p) => p.price === 0) ? "free plan available" : "no free plan"}
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {tool.plans.map((plan) => {
                const isFree = plan.price === 0;
                return (
                  <div
                    key={plan.name}
                    className={cn(
                      "rounded-xl border p-4",
                      isFree ? "border-mint/30 bg-mint/5" : "border-line bg-ink-2/50",
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-white">{plan.name}</h3>
                      <p className={cn("text-lg font-extrabold", isFree ? "text-mint" : "text-white")}>
                        {formatPrice(plan.price)}
                      </p>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">{plan.billingNote}</p>
                    <ul className="mt-3 space-y-1.5">
                      {plan.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-1.5 text-xs text-slate-300">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {lowest !== null
                ? `Lowest paid plan starts at ${formatPrice(lowest)} per month. Prices are in USD and may vary by region.`
                : "This tool has no paid subscription in the listed plans. Some optional services may be billed by usage."}
            </p>
          </section>

          {/* Terms */}
          <section className="card p-6">
            <h2 className="text-lg font-bold text-white">Limits and terms</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              {terms.map((t) => (
                <div key={t.label} className="rounded-xl border border-line bg-ink-2/50 p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-sky/80">
                    <Info className="h-3.5 w-3.5" />
                    {t.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-300">{t.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Reviews */}
          <section className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-white">Community reviews</h2>
              {toolReviews.length > 0 && (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Stars value={avgRating} />
                  <span className="font-semibold text-white">{avgRating.toFixed(1)}</span>
                  <span>({toolReviews.length})</span>
                </div>
              )}
            </div>

            <form onSubmit={submitReview} className="mt-4 rounded-xl border border-line bg-ink-2/50 p-4">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <MessageSquarePlus className="h-4 w-4 text-sky" />
                Write a review
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="rev-author" className="mb-1 block text-xs font-semibold text-slate-300">Display name</label>
                  <input id="rev-author" value={author} onChange={(e) => setAuthor(e.target.value)} className="input" placeholder="e.g. Alex M." maxLength={40} />
                </div>
                <div>
                  <span className="mb-1 block text-xs font-semibold text-slate-300">Your rating</span>
                  <div className="flex h-[42px] items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-label={`${n} star${n > 1 ? "s" : ""}`}
                        aria-pressed={rating === n}
                        className="cursor-pointer p-0.5"
                      >
                        <Star className={cn("h-5 w-5 transition", n <= rating ? "fill-amber-400 text-amber-400" : "text-slate-600 hover:text-amber-300")} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="rev-title" className="mb-1 block text-xs font-semibold text-slate-300">Title</label>
                  <input id="rev-title" value={title} onChange={(e) => setTitle(e.target.value)} className="input" placeholder="Sum up your experience" maxLength={80} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="rev-body" className="mb-1 block text-xs font-semibold text-slate-300">Review</label>
                  <textarea id="rev-body" value={body} onChange={(e) => setBody(e.target.value)} className="input min-h-24 resize-y" placeholder="What did you use it for? What worked and what did not?" maxLength={600} />
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">For this MVP, reviews are saved in your browser only.</p>
                <button type="submit" className="btn-primary btn-sm" disabled={!author.trim() || !title.trim() || !body.trim()}>
                  Post review
                </button>
              </div>
              {submitted && <p className="mt-2 text-xs font-medium text-mint">Thanks. Your review is now shown below.</p>}
            </form>

            <div className="mt-5 space-y-3">
              {toolReviews.length === 0 ? (
                <p className="text-sm text-slate-400">No reviews yet. Be the first to share how you use {tool.name}.</p>
              ) : (
                toolReviews.map((r) => (
                  <article key={r.id} className="rounded-xl border border-line bg-ink-2/40 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{r.author}</span>
                        <Stars value={r.rating} />
                      </div>
                      <span className="text-xs text-slate-500">{formatDate(r.date)}</span>
                    </div>
                    <h4 className="mt-2 text-sm font-bold text-slate-100">{r.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{r.body}</p>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <section className="card p-5">
            <h2 className="text-sm font-bold text-white">At a glance</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400">Starting price</dt>
                <dd className="text-right font-semibold text-white">{price.main}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400">Free access</dt>
                <dd className="text-right font-semibold text-mint">
                  {tool.freeTypes.length ? FREE_TYPE_LABELS[tool.freeTypes[0]] + (tool.freeTypes.length > 1 ? ` +${tool.freeTypes.length - 1}` : "") : "None"}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400">Category</dt>
                <dd className="text-right">
                  <Link href={`/tools?category=${tool.category}`} className="font-semibold text-sky hover:text-white">
                    {category?.short ?? tool.category}
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Platforms</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {tool.platforms.map((p) => (
                    <span key={p} className="tag">{p}</span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-5 rounded-xl border border-line bg-ink-2/60 p-3.5 text-xs">
              <p className="flex items-center gap-1.5 font-semibold text-slate-200">
                <BadgeCheck className="h-3.5 w-3.5 text-sky" />
                Last verified: {formatDate(tool.verifiedAt)}
              </p>
              <a href={tool.sourceUrl} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-flex items-center gap-1 break-all">
                Pricing source
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            </div>
          </section>

          {toolOffers.length > 0 && (
            <section className="card p-5">
              <h2 className="text-sm font-bold text-white">Offers for {tool.name}</h2>
              <ul className="mt-3 space-y-2.5">
                {toolOffers.map((o) => (
                  <li key={o.id} className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3">
                    <p className="text-sm font-semibold text-amber-100">{o.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{o.eligibility}</p>
                    <a href={o.sourceUrl} target="_blank" rel="noopener noreferrer" className="link mt-1.5 inline-flex items-center gap-1 text-xs font-semibold">
                      Official offer page <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
              <Link href="/deals" className="mt-3 inline-block text-xs font-semibold text-sky hover:text-white">
                See all deals →
              </Link>
            </section>
          )}

          <section className="card p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <ShieldCheck className="h-4 w-4 text-mint" />
              How we verify
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Every plan record stores a source URL and a last-verified date. Lantern links to official provider pages
              and does not host AI models or handle payments.
            </p>
          </section>
        </aside>
      </div>

      {/* Alternatives */}
      {alternatives.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">{alternatives[0].explicit ? "Alternatives" : "Related tools"}</p>
              <h2 className="section-title mt-1.5">
                {alternatives[0].explicit ? `Alternatives to ${tool.name}` : `More tools in ${category?.short ?? tool.category}`}
              </h2>
            </div>
            <Link href={`/alternatives?tool=${tool.slug}`} className="btn-ghost btn-sm">
              Compare alternatives
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {alternatives.slice(0, 3).map(({ tool: alt }) => (
              <ToolCard key={alt.slug} tool={alt} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
