"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BadgePercent,
  Gift,
  GitCompareArrows,
  Heart,
  Home,
  LayoutGrid,
  Layers,
  Search,
  Shuffle,
  type LucideIcon,
} from "lucide-react";
import { BrandLockup } from "./brand";
import { CategoryIcon } from "./category-icon";
import { useAtlas } from "./providers";
import { categories } from "@/data/categories";
import { tools, toolsByCategory } from "@/data/tools";
import { cn } from "@/lib/utils";

const PRIMARY: { href: string; label: string; icon: LucideIcon; exact?: boolean }[] = [
  { href: "/", label: "Home", icon: Home, exact: true },
  { href: "/tools", label: "All tools", icon: LayoutGrid },
  { href: "/compare", label: "Compare", icon: GitCompareArrows },
  { href: "/free", label: "Free finder", icon: Gift },
  { href: "/alternatives", label: "Alternatives", icon: Shuffle },
  { href: "/deals", label: "Deals & offers", icon: BadgePercent },
  { href: "/stacks", label: "Stacks", icon: Layers },
  { href: "/favorites", label: "Saved", icon: Heart },
];

const CATEGORY_COLORS: Record<string, string> = {
  chat: "#c084fc",
  image: "#fb923c",
  video: "#f87171",
  audio: "#38bdf8",
  code: "#60a5fa",
  writing: "#facc15",
  productivity: "#34d399",
  automation: "#a3e635",
  education: "#f472b6",
  business: "#2dd4bf",
};

export function AppSidebar() {
  const pathname = usePathname();
  const { compare, favorites, ready } = useAtlas();

  function isActive(href: string, exact?: boolean) {
    if (exact) return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function focusSearch() {
    window.dispatchEvent(new Event("lantern:focus-search"));
  }

  return (
    <aside className="sticky top-0 hidden h-screen w-[256px] shrink-0 flex-col border-r border-line bg-ink-2/40 lg:flex">
      <div className="flex h-16 shrink-0 items-center border-b border-line px-4">
        <BrandLockup />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
        <button
          type="button"
          onClick={focusSearch}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-panel-2 px-3 py-2.5 text-left text-sm text-slate-400 shadow-sm transition hover:border-sky/50 hover:text-white"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="flex-1">Search everything</span>
          <span className="flex items-center gap-1">
            <kbd className="kbd">Ctrl</kbd>
            <kbd className="kbd">K</kbd>
          </span>
        </button>

        <nav className="mt-4 space-y-0.5" aria-label="Main navigation">
          {PRIMARY.map((item) => {
            const active = isActive(item.href, item.exact);
            const count = item.href === "/compare" ? compare.length : item.href === "/favorites" ? favorites.length : 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition",
                  active
                    ? "bg-white font-semibold text-ink shadow-sm"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {ready && count > 0 && (
                  <span
                    className={cn(
                      "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold",
                      active ? "bg-brand text-on-brand" : "bg-brand text-on-brand",
                    )}
                  >
                    {count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 flex items-center justify-between px-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Categories</p>
          <span className="text-[11px] text-slate-500">{tools.length} tools</span>
        </div>
        <nav className="mt-2 space-y-0.5" aria-label="Categories">
          {categories.map((cat) => {
            const color = CATEGORY_COLORS[cat.id] ?? "#f1cd5c";
            return (
              <Link
                key={cat.id}
                href={`/tools?category=${cat.id}`}
                className="group flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-[13px] font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
              >
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md"
                  style={{ backgroundColor: `${color}24`, color }}
                >
                  <CategoryIcon id={cat.id} className="h-3 w-3" />
                </span>
                <span className="flex-1 truncate">{cat.short}</span>
                <span className="text-[11px] text-slate-500 group-hover:text-slate-400">
                  {toolsByCategory(cat.id).length}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 rounded-2xl bg-brand p-4 text-on-brand">
          <p className="text-sm font-extrabold">Build your own AI stack</p>
          <p className="mt-1 text-xs leading-relaxed text-on-brand/75">
            Group tools for one workflow and share the set with a link.
          </p>
          <Link
            href="/stacks"
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-on-brand px-3 py-2 text-xs font-bold text-brand transition hover:opacity-90"
          >
            Open stack builder
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
