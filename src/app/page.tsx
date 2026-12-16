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
  Sparkles,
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
import { FREE_TYPE_DESCRIPTIONS, FREE_TYPE_LABELS, cn } from "@/lib/utils";
import { categoryStyle } from "@/lib/category-colors";

const MODULES = [
  {
    href: "/compare",
    title: "Comparison Engine",
    text: "Put up to four tools side by side. Compare features, plans, free tiers, limits and commercial terms.",
    icon: GitCompareArrows,
    accent: "border-accent-indigo/25 bg-accent-indigo/10 text-accent-indigo",
    link: "text-accent-indigo",
  },
  {
    href: "/free",
    title: "Free AI Finder",
    text: "See what free access really means: completely free, freemium, credits, trial, open source or no signup.",
    icon: Gift,
    accent: "border-accent-teal/25 bg-accent-teal/10 text-accent-teal",
    link: "text-accent-teal",
  },
  {
    href: "/alternatives",
    title: "Alternatives Finder",
    text: "Start from a tool you already know. Find similar products that cost less or offer more free access.",
    icon: Shuffle,
    accent: "border-accent-coral/25 bg-accent-coral/10 text-accent-coral",
    link: "text-accent-coral",
  },
  {
    href: "/deals",
    title: "Deals and Offers",
    text: "Check student discounts, signup credits, startup programs and annual savings with source links.",
    icon: BadgePercent,
    accent: "border-accent-amber/25 bg-accent-amber/10 text-accent-amber",
    link: "text-accent-amber",
  },
  {
    href: "/stacks",
    title: "AI Stack Builder",
    text: "Group tools into a workflow for research, writing, images or any task. Share the stack with a link.",
    icon: Layers,
    accent: "border-accent-blue/25 bg-accent-blue/10 text-accent-blue",
    link: "text-accent-blue",
  },
  {
    href: "/tools",
    title: "Reviews and Favourites",
    text: "Save the tools you like, read community reviews and add your own notes on what works.",
    icon: Star,
    accent: "border-accent-pink/25 bg-accent-pink/10 text-accent-pink",
    link: "text-accent-pink",
  },
];

const FREE_ACCENTS = [
  "border-accent-teal/25 bg-accent-teal/10 text-accent-teal",
  "border-accent-indigo/25 bg-accent-indigo/10 text-accent-indigo",
  "border-accent-violet/25 bg-accent-violet/10 text-accent-violet",
  "border-accent-amber/25 bg-accent-amber/10 text-accent-amber",
  "border-accent-coral/25 bg-accent-coral/10 text-accent-coral",
  "border-accent-cyan/25 bg-accent-cyan/10 text-accent-cyan",
];

export default function HomePage() {
  const quickLinks = [
    { label: "Free AI tools", href: "/tools?free=1", dot: "bg-accent-teal" },
    { label: "Image generation", href: "/tools?category=image", dot: "bg-accent-coral" },
    { label: "Coding assistants", href: "/tools?category=code", dot: "bg-accent-blue" },
    { label: "Video generation", href: "/tools?category=video", dot: "bg-accent-orange" },
    { label: "Open source", href: "/tools?free=open-source", dot: "bg-accent-lime" },
  ];
  const topOffers = offers.slice(0, 3);
  const heroCats = categories.filter((c) => ["chat", "image", "video", "code"].includes(c.id));
  const stats = [
    {
      value: tools.length,
      label: "AI tools listed",
      icon: LayoutGrid,
      accent: "border-accent-indigo/25 bg-accent-indigo/10 text-accent-indigo",
    },
    {
      value: categories.length,
      label: "Categories",
      icon: Layers,
      accent: "border-accent-teal/25 bg-accent-teal/10 text-accent-teal",
    },
    {
      value: tools.filter((t) => t.freeTypes.length > 0).length,
      label: "Tools with free access",
      icon: Gift,
      accent: "border-accent-coral/25 bg-accent-coral/10 text-accent-coral",
    },
    {
      value: offers.length,
      label: "Offers with sources",
      icon: BadgePercent,
      accent: "border-accent-amber/25 bg-accent-amber/10 text-accent-amber",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="hero-mesh relative overflow-hidden border-b border-line/70">
        <div className="container-page pb-16 pt-12 sm:pt-16 lg:pb-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-slate-300 shadow-sm">
                  <span className="flex -space-x-1">
                    <span className="h-2 w-2 rounded-full bg-accent-violet" />
                    <span className="h-2 w-2 rounded-full bg-accent-teal" />
                    <span className="h-2 w-2 rounded-full bg-accent-coral" />
                  </span>
                  {tools.length} tools · {categories.length} categories
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-sky">
                  <Sparkles className="h-3.5 w-3.5" />
                  Free to use. No account needed.
                </span>
              </div>

              <h1 className="mt-6 font-display text-[2.55rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.15rem] xl:text-[3.45rem] 2xl:text-[3.9rem]">
                Pick the <span className="text-gradient">right AI tool.</span>
                <br />
                Skip the guesswork.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                <strong className="font-semibold text-slate-200">Pricing, free plans and clear comparisons</strong> for
                the AI tools people actually use. PickAI keeps the details together, so you can choose in minutes and
                not in twenty open tabs.
              </p>

              <div className="mt-7">
                <GlobalSearch variant="hero" placeholder="Try 'free video generator' or 'coding assistant'..." />
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href="/tools" className="btn-primary px-5 py-3">
                  <LayoutGrid className="h-4 w-4" />
                  Explore all {tools.length} tools
                </Link>
                <Link href="/compare" className="btn-ghost px-5 py-3">
                  <GitCompareArrows className="h-4 w-4" />
                  Compare tools
                </Link>
                <Link href="/free" className="btn-ghost px-5 py-3">
                  <Gift className="h-4 w-4" />
                  Free finder
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500">Popular:</span>
                {quickLinks.map((q) => (
                  <Link key={q.href} href={q.href} className="chip">
                    <span className={cn("h-1.5 w-1.5 rounded-full", q.dot)} />
                    {q.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Colorful bento */}
            <div className="relative">
              <div className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-accent-indigo/15 via-accent-teal/10 to-accent-coral/15 blur-2xl" />
              <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
                {heroCats.map((cat) => {
                  const style = categoryStyle(cat.id);
                  return (
                    <Link
                      key={cat.id}
                      href={`/tools?category=${cat.id}`}
                      className="card card-hover group relative overflow-hidden p-5"
                    >
                      <div className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br opacity-90", style.gradient)} />
                      <div className="relative">
                        <div className="flex items-center justify-between">
                          <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl border", style.icon)}>
                            <CategoryIcon id={cat.id} className="h-5 w-5" />
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {toolsByCategory(cat.id).length} tools
                          </span>
                        </div>
                        <h2 className="mt-4 text-base font-extrabold text-white">{cat.short}</h2>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">{cat.description}</p>
                        <span className={cn("mt-3 inline-flex items-center gap-1 text-xs font-semibold", style.text)}>
                          Browse
                          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}

                <div className="card col-span-2 flex flex-wrap items-center gap-3 p-4">
                  <div className="flex items-center gap-1.5">
                    {featuredTools.slice(0, 4).map((t) => (
                      <span key={t.slug} className="rounded-xl ring-2 ring-panel">
                        <ToolLogo monogram={t.monogram} tint={t.logoTint} size="sm" />
                      </span>
                    ))}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-white">Compare up to 4 tools side by side</p>
                    <p className="text-xs text-slate-400">Plans, free tiers, limits and terms in one table.</p>
                  </div>
                  <Link href="/compare" className="btn-primary btn-sm">
                    Compare
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="card flex items-center gap-3 px-4 py-4">
                <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border", s.accent)}>
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <dd className="text-2xl font-extrabold tracking-tight text-white">{s.value}</dd>
                  <dt className="text-xs text-slate-400">{s.label}</dt>
                </div>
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
          {categories.map((cat) => {
            const style = categoryStyle(cat.id);
            return (
              <Link
                key={cat.id}
                href={`/tools?category=${cat.id}`}
                className="card card-hover group flex flex-col p-4"
              >
                <div className="flex items-center justify-between">
                  <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl border", style.icon)}>
                    <CategoryIcon id={cat.id} className="h-5 w-5" />
                  </span>
                  <span className={cn("text-xs font-semibold", style.text)}>
                    {toolsByCategory(cat.id).length} tools
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold leading-snug text-white">{cat.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">{cat.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured tools */}
      <section className="border-y border-line/70 bg-ink-2/50">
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
              <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl border", m.accent)}>
                <m.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-white">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{m.text}</p>
              <span className={cn("mt-4 inline-flex items-center gap-1.5 text-xs font-semibold", m.link)}>
                Open module <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Free access types */}
      <section className="border-y border-line/70 bg-ink-2/50">
        <div className="container-page py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Free AI Finder</p>
              <h2 className="section-title mt-2">Not all &ldquo;free&rdquo; plans are equal</h2>
              <p className="muted mt-2 max-w-2xl">
                PickAI separates six types of free access, so you know if a tool is truly free, limited, or just a
                short trial.
              </p>
            </div>
            <Link href="/free" className="btn-ghost">
              Open Free AI Finder
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(FREE_TYPE_LABELS).map(([key, label], i) => (
              <Link key={key} href={`/free#${key}`} className="card card-hover flex items-start gap-3 p-4">
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                    FREE_ACCENTS[i % FREE_ACCENTS.length],
                  )}
                >
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-white">{label}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-slate-400">
                    {FREE_TYPE_DESCRIPTIONS[key]}
                  </span>
                </span>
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
        <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#4f46e5_0%,#7c3aed_45%,#0d9488_100%)] px-6 py-14 text-center shadow-xl shadow-indigo-500/20 sm:px-12">
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#f472b6]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-[#fbbf24]/30 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ffffff]/15 px-3 py-1 text-xs font-semibold text-[#ffffff]">
              <Sparkles className="h-3.5 w-3.5" />
              Your next favourite tool is one click away
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#ffffff] sm:text-4xl">
              Ready to build your AI stack?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#ffffff]/80">
              Pick the tools that fit your work, compare the cost and keep the best ones in a shareable collection.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl bg-[#ffffff] px-5 py-3 text-sm font-bold text-[#1e1b4b] shadow-sm transition hover:bg-[#f1f5f9]"
              >
                Browse AI tools
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/compare"
                className="inline-flex items-center gap-2 rounded-xl border border-[#ffffff]/30 bg-[#ffffff]/10 px-5 py-3 text-sm font-semibold text-[#ffffff] transition hover:bg-[#ffffff]/20"
              >
                <GitCompareArrows className="h-4 w-4" />
                Compare tools
              </Link>
              <Link
                href="/stacks"
                className="inline-flex items-center gap-2 rounded-xl border border-[#ffffff]/30 bg-[#ffffff]/10 px-5 py-3 text-sm font-semibold text-[#ffffff] transition hover:bg-[#ffffff]/20"
              >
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
