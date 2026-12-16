"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, X } from "lucide-react";
import { GlobalSearch } from "./global-search";
import { BrandLockup } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { useAtlas } from "./providers";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/tools", label: "All tools" },
  { href: "/compare", label: "Compare" },
  { href: "/free", label: "Free finder" },
  { href: "/alternatives", label: "Alternatives" },
  { href: "/deals", label: "Deals & offers" },
  { href: "/stacks", label: "Stacks" },
];

function pageLabel(pathname: string) {
  if (pathname === "/") return "Home";
  if (pathname.startsWith("/tools/")) return "Tool profile";
  if (pathname === "/tools") return "All tools";
  if (pathname.startsWith("/compare")) return "Compare";
  if (pathname.startsWith("/free")) return "Free AI finder";
  if (pathname.startsWith("/alternatives")) return "Alternatives";
  if (pathname.startsWith("/deals")) return "Deals & offers";
  if (pathname.startsWith("/stacks")) return "Stacks";
  if (pathname.startsWith("/favorites")) return "Saved tools";
  return "Explore";
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { compare, favorites, ready } = useAtlas();

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function focusSearch() {
    setMenuOpen(false);
    window.dispatchEvent(new Event("lantern:focus-search"));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <div className="lg:hidden">
          <BrandLockup markClassName="h-8 w-8" onClick={() => setMenuOpen(false)} />
        </div>

        <div className="hidden min-w-0 items-center gap-3 lg:flex">
          <span className="text-sm font-semibold text-white">{pageLabel(pathname)}</span>
          <span className="h-4 w-px bg-line" />
          <button
            type="button"
            onClick={focusSearch}
            className="flex cursor-pointer items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <Search className="h-3.5 w-3.5" />
            <kbd className="kbd">Ctrl</kbd>
            <kbd className="kbd">K</kbd>
            <span className="hidden xl:inline">search</span>
          </button>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden w-52 sm:block xl:w-72">
            <GlobalSearch variant="header" />
          </div>

          <Link
            href="/favorites"
            aria-label="Saved tools"
            title="Saved tools"
            className="hidden h-9 items-center gap-1.5 rounded-xl border border-line bg-panel-2 px-2.5 text-xs font-semibold text-slate-300 shadow-sm transition hover:border-brand hover:bg-brand/10 hover:text-white sm:flex"
          >
            <Heart className="h-4 w-4" />
            {ready && favorites.length > 0 && <span>{favorites.length}</span>}
          </Link>

          <ThemeToggle />

          <button
            type="button"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-line bg-panel-2 text-slate-300 shadow-sm transition hover:border-brand hover:text-white lg:hidden"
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
          <div className="sm:hidden">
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
                    ? "bg-white font-semibold text-ink"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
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
                  ? "bg-white font-semibold text-ink"
                  : "text-slate-300 hover:bg-white/5 hover:text-white",
              )}
            >
              Saved{favorites.length > 0 ? ` (${favorites.length})` : ""}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
