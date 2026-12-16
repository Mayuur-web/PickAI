"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X } from "lucide-react";
import { GlobalSearch } from "./global-search";
import { BrandLockup } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { useAtlas } from "./providers";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/tools", label: "Tools" },
  { href: "/compare", label: "Compare" },
  { href: "/free", label: "Free finder" },
  { href: "/alternatives", label: "Alternatives" },
  { href: "/deals", label: "Deals" },
  { href: "/stacks", label: "Stacks" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { compare, favorites, ready } = useAtlas();

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="h-1 w-full bg-[linear-gradient(90deg,#6366f1,#14b8a6,#f43f5e,#f59e0b)]" />
      <div className="border-b border-line bg-ink/85 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center gap-3">
          <BrandLockup onClick={() => setMenuOpen(false)} />

          <nav className="ml-5 hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm font-medium transition",
                  isActive(item.href)
                    ? "bg-brand/10 font-semibold text-sky"
                    : "text-slate-400 hover:bg-ink-2 hover:text-white",
                )}
              >
                {item.label}
                {item.href === "/compare" && ready && compare.length > 0 && (
                  <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-on-brand">
                    {compare.length}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden w-44 md:block xl:w-64">
              <GlobalSearch variant="header" />
            </div>

            <Link
              href="/favorites"
              aria-label="Saved tools"
              title="Saved tools"
              className="hidden h-9 items-center gap-1.5 rounded-xl border border-line bg-panel-2 px-2.5 text-xs font-semibold text-slate-300 shadow-sm transition hover:border-brand/40 hover:bg-brand/5 hover:text-sky sm:flex"
            >
              <Heart className="h-4 w-4" />
              {ready && favorites.length > 0 && <span>{favorites.length}</span>}
            </Link>

            <ThemeToggle />

            <button
              type="button"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-line bg-panel-2 text-slate-300 shadow-sm transition hover:border-brand/40 hover:text-sky lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-line bg-panel px-4 py-4 lg:hidden">
            <div className="container-page px-0">
              <div className="md:hidden">
                <GlobalSearch variant="header" />
              </div>
              <nav className="mt-3 grid grid-cols-2 gap-1.5">
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "rounded-xl px-3 py-2.5 text-sm font-medium transition",
                      isActive(item.href)
                        ? "bg-brand/10 font-semibold text-sky"
                        : "text-slate-300 hover:bg-ink-2 hover:text-white",
                    )}
                  >
                    {item.label}
                    {item.href === "/compare" && ready && compare.length > 0 ? ` (${compare.length})` : ""}
                  </Link>
                ))}
                <Link
                  href="/favorites"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-sm font-medium transition",
                    isActive("/favorites")
                      ? "bg-brand/10 font-semibold text-sky"
                      : "text-slate-300 hover:bg-ink-2 hover:text-white",
                  )}
                >
                  Saved{favorites.length > 0 ? ` (${favorites.length})` : ""}
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
