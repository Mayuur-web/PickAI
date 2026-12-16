"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { toolBySlug } from "@/data/tools";
import { ToolCard } from "./tool-card";
import { useAtlas } from "./providers";

export function FavoritesList() {
  const { ready, favorites } = useAtlas();
  const saved = favorites.map((s) => toolBySlug[s]).filter(Boolean);

  return (
    <div className="container-page py-10">
      <div className="max-w-3xl">
        <p className="eyebrow">Favourites</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Saved AI tools</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Tools you save with the heart button appear here. Your list is stored in this browser.
        </p>
      </div>

      {!ready ? (
        <div className="card mt-8 h-40 animate-pulse" />
      ) : saved.length === 0 ? (
        <div className="card mt-8 flex flex-col items-center px-6 py-16 text-center">
          <Heart className="h-9 w-9 text-slate-600" />
          <h2 className="mt-4 text-lg font-bold text-white">No saved tools yet</h2>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Press the heart icon on any tool card or product profile to keep it here.
          </p>
          <Link href="/tools" className="btn-primary mt-5">
            Browse AI tools
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-5 text-sm text-slate-400">
            <span className="font-bold text-white">{saved.length}</span> saved {saved.length === 1 ? "tool" : "tools"}
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
