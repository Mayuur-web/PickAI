"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { searchTools } from "@/data/tools";
import { categoryName } from "@/data/categories";
import { ToolLogo } from "./tool-logo";
import { cn } from "@/lib/utils";

export function GlobalSearch({
  variant = "header",
  initialQuery = "",
  placeholder,
}: {
  variant?: "header" | "hero";
  initialQuery?: string;
  placeholder?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchTools(query, variant === "hero" ? 6 : 5), [query, variant]);
  const showPanel = open && query.trim().length > 0;

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  useEffect(() => {
    if (variant !== "header") return;
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
        setOpen(true);
      }
    }
    function onFocusRequest() {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("lantern:focus-search", onFocusRequest);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("lantern:focus-search", onFocusRequest);
    };
  }, [variant]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function goToAll() {
    const q = query.trim();
    setOpen(false);
    router.push(q ? `/tools?q=${encodeURIComponent(q)}` : "/tools");
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (!showPanel) {
      if (e.key === "Enter") goToAll();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const pick = results[active];
      if (pick) {
        setOpen(false);
        router.push(`/tools/${pick.slug}`);
      } else {
        goToAll();
      }
    }
  }

  return (
    <div ref={wrapRef} className={cn("relative", variant === "hero" ? "w-full max-w-2xl" : "w-full")}>
      <div className={cn(variant === "hero" ? "flex items-center gap-2" : "relative")}>
        <div className="relative flex-1">
          <Search
            className={cn(
              "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500",
              variant === "hero" ? "h-5 w-5" : "h-4 w-4",
            )}
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            placeholder={placeholder ?? (variant === "hero" ? "Search AI tools, tasks or categories..." : "Search AI tools...")}
            aria-label="Search AI tools"
            className={cn(
              "input",
              variant === "hero" ? "h-14 rounded-2xl pl-11 pr-10 text-base shadow-sm" : "py-2 pl-9 pr-8 text-sm",
            )}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setOpen(false);
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {variant === "hero" && (
          <button type="button" onClick={goToAll} className="btn-primary h-14 shrink-0 rounded-2xl px-6 text-base">
            Search
          </button>
        )}
      </div>

      {showPanel && (
        <div
          className={cn(
            "absolute z-50 mt-2 overflow-hidden rounded-2xl border border-line bg-panel shadow-xl shadow-black/20",
            variant === "hero" ? "left-0 right-0" : "left-0 w-[22rem] max-w-[calc(100vw-2rem)]",
          )}
        >
          {results.length === 0 ? (
            <p className="px-4 py-4 text-sm text-slate-400">
              No tools match &ldquo;{query.trim()}&rdquo;. Try a task like &ldquo;video&rdquo; or &ldquo;free coding&rdquo;.
            </p>
          ) : (
            <ul className="py-1.5">
              {results.map((tool, i) => (
                <li key={tool.slug}>
                  <Link
                    href={`/tools/${tool.slug}`}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-2.5",
                      i === active ? "bg-brand/15" : "hover:bg-brand/15",
                    )}
                  >
                    <ToolLogo monogram={tool.monogram} tint={tool.logoTint} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-white">{tool.name}</span>
                      <span className="block truncate text-xs text-slate-400">{categoryName(tool.category)}</span>
                    </span>
                    <span className="hidden shrink-0 text-[11px] text-slate-500 sm:block">{tool.tags[0]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            onClick={goToAll}
            className={cn(
              "flex w-full cursor-pointer items-center justify-between border-t border-line px-4 py-2.5 text-left text-xs font-semibold text-sky hover:bg-brand/15",
              active === results.length && "bg-brand/15",
            )}
          >
            <span>See all results in the directory</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
