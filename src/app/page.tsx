import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  GitCompareArrows,
  Gift,
  LayoutGrid,
  Layers,
  Shuffle,
  Star,
} from "lucide-react";
import { GlobalSearch } from "@/components/global-search";
import { ToolCard } from "@/components/tool-card";
import { ToolLogo } from "@/components/tool-logo";
import { OfferCard } from "@/components/offer-card";
import { CategoryIcon } from "@/components/category-icon";
import { categories, categoryById } from "@/data/categories";
import { featuredTools, tools, toolsByCategory } from "@/data/tools";
import { offers } from "@/data/offers";
import { FREE_TYPE_DESCRIPTIONS, FREE_TYPE_LABELS } from "@/lib/utils";

const MODULES = [
  {
    href: "/compare",
    title: "Comparison Engine",
    text: "Put up to four tools side by side. Compare features, plans, free tiers, limits and commercial terms.",
    icon: GitCompareArrows,
  },
  {
    href: "/free",
    title: "Free AI Finder",
    text: "See what free access really means: completely free, freemium, credits, trial, open source or no signup.",
    icon: Gift,
  },
  {
    href: "/alternatives",
    title: "Alternatives Finder",
    text: "Start from a tool you already know. Find similar products that cost less or offer more free access.",
    icon: Shuffle,
  },
  {
    href: "/deals",
    title: "Deals and Offers",
    text: "Check student discounts, signup credits, startup programs and annual savings with source links.",
    icon: BadgePercent,
  },
  {
    href: "/stacks",
    title: "AI Stack Builder",
    text: "Group tools into a workflow for research, writing, images or any task. Share the stack with a link.",
    icon: Layers,
  },
  {
    href: "/tools",
    title: "Reviews and Favourites",
    text: "Save the tools you like, read community reviews and add your own notes on what works.",
    icon: Star,
  },
];

export default function HomePage() {
  const quickLinks = [
    { label: "Free AI tools", href: "/tools?free=1" },
    { label: "Image generation", href: "/tools?category=image" },
    { label: "Coding assistants", href: "/tools?category=code" },
    { label: "Video generation", href: "/tools?category=video" },
    { label: "Open source", href: "/tools?free=open-source" },
  ];
  const topOffers = offers.slice(0, 3);
  const starterPicks = featuredTools.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line/70">
        <div className="container-page pb-14 pt-10 sm:pt-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-slate-300 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-mint" />
                  {tools.length} tools · {categories.length} categories
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/25 px-3 py-1 text-xs font-semibold text-sky">
                  Free to use. No account needed.
                </span>
              </div>

              <h1 className="mt-6 text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl xl:text-[4.4rem]">
                Every AI tool
                <br />
                you need.
                <br />
                <span className="mt-2 inline-block text-[0.8em] tracking-[-0.02em]">
                  Right in <span className="marker">one place.</span>
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                <strong className="font-semibold text-slate-200">Pricing, free plans and plain comparisons</strong> for
                the tools people actually use. Lantern keeps the details together, so you can choose in minutes and not
                in twenty open tabs.
              </p>

              <div className="mt-7">
                <GlobalSearch variant="hero" placeholder="Try 'free video generator' or 'coding assistant'..." />
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href="/tools" className="btn-primary px-5 py-3">
                  <LayoutGrid className="h-4 w-4" />
                  All {tools.length} tools
                </Link>
                <Link href="/compare" className="btn-ghost px-5 py-3">
                  <GitCompareArrows className="h-4 w-4" />
                  Compare tools
                </Link>
                <Link href="/free" className="btn-ghost px-5 py-3">
                  <Gift className="h-4 w-4" />
                  Free AI finder
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500">Popular:</span>
                {quickLinks.map((q) => (
                  <Link key={q.href} href={q.href} className="chip">
                    {q.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Starter shortlist */}
            <aside className="card overflow-hidden shadow-[0_18px_50px_-38px_rgba(28,25,18,0.55)]">
              <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
                <div>
                  <p className="text-sm font-bold text-white">Start here</p>
                  <p className="mt-0.5 text-xs text-slate-400">Four popular picks for a first look.</p>
                </div>
                <span className="shrink-0 rounded-full bg-brand/25 px-2.5 py-1 text-[11px] font-semibold text-sky">
                  Shortlist
                </span>
              </div>
              <ul className="divide-y divide-line/70">
                {starterPicks.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-ink-2/60"
                    >
                      <ToolLogo monogram={tool.monogram} tint={tool.logoTint} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="truncate text-sm font-bold text-white">{tool.name}</span>
                          {tool.freeTypes.length > 0 && (
                            <span className="shrink-0 rounded-full bg-mint/10 px-1.5 py-0.5 text-[10px] font-semibold text-mint">
                              Free option
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-slate-400">
                          {categoryById[tool.category]?.short ?? tool.category} · {tool.tagline}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-sky" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between gap-3 border-t border-line bg-ink-2/50 px-5 py-3">
                <Link href="/tools" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky hover:underline">
                  Browse the full directory
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <span className="text-[11px] text-slate-500">Prices in USD</span>
              </div>
            </aside>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: tools.length, label: "AI tools listed" },
              { value: categories.length, label: "Categories" },
              { value: tools.filter((t) => t.freeTypes.length > 0).length, label: "Tools with free access" },
              { value: offers.length, label: "Offers with sources" },
            ].map((s) => (
              <div key={s.label} className="card px-4 py-5 text-center">
                <dt className="order-2 mt-1 text-xs text-slate-400">{s.label}</dt>
                <dd className="text-3xl font-extrabold text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Browse by category</p>
            <h2 className="section-title mt-2">Explore AI tools by what you need to do</h2>
          </div>
          <Link href="/tools" className="btn-ghost">
            View all {tools.length} tools
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/tools?category=${cat.id}`}
              className="card card-hover group flex flex-col p-4"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/40 bg-brand/20 text-sky">
                  <CategoryIcon id={cat.id} className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold text-slate-500 group-hover:text-sky">
                  {toolsByCategory(cat.id).length} tools
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold leading-snug text-white">{cat.name}</h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured tools */}
      <section className="border-y border-line/70 bg-ink-2/40">
        <div className="container-page py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Popular picks</p>
              <h2 className="section-title mt-2">Featured AI tools</h2>
              <p className="muted mt-2">Well-known tools across chat, images, video, code, audio and automation.</p>
            </div>
            <Link href="/tools" className="btn-ghost">
              Open the directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTools.slice(0, 8).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="container-page py-16">
        <p className="eyebrow">Built for better decisions</p>
        <h2 className="section-title mt-2">More than a list of links</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => (
            <Link key={m.href} href={m.href} className="card card-hover group p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/40 bg-brand/20 text-sky">
                <m.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-white group-hover:text-sky">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{m.text}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky">
                Open module <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Free access types */}
      <section className="border-y border-line/70 bg-ink-2/40">
        <div className="container-page py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Free AI Finder</p>
              <h2 className="section-title mt-2">Not all &ldquo;free&rdquo; plans are equal</h2>
              <p className="muted mt-2 max-w-2xl">
                Lantern separates six types of free access, so you know if a tool is truly free, limited, or just a
                short trial.
              </p>
            </div>
            <Link href="/free" className="btn-ghost">
              Open Free AI Finder
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(FREE_TYPE_LABELS).map(([key, label]) => (
              <Link key={key} href={`/free#${key}`} className="card card-hover p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-mint" />
                  <h3 className="text-sm font-bold text-white">{label}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{FREE_TYPE_DESCRIPTIONS[key]}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Deals */}
      <section className="container-page py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Deals and offers</p>
            <h2 className="section-title mt-2">Save on tools you already need</h2>
          </div>
          <Link href="/deals" className="btn-ghost">
            See all offers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {topOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-page pb-4">
        <div className="card relative overflow-hidden px-6 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/20 via-transparent to-mint/10" />
          <div className="relative">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Ready to build your AI stack?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              Pick the tools that fit your work, compare the cost and keep the best ones in a shareable collection.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/tools" className="btn-primary">
                Browse AI tools
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/compare" className="btn-ghost">
                <GitCompareArrows className="h-4 w-4" />
                Compare tools
              </Link>
              <Link href="/stacks" className="btn-ghost">
                <Layers className="h-4 w-4" />
                Build a stack
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
