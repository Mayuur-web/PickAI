"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BadgePercent, ShieldCheck } from "lucide-react";
import type { OfferType } from "@/lib/types";
import { offers } from "@/data/offers";
import { OFFER_TYPE_ICONS, OFFER_TYPE_LABELS } from "@/lib/utils";
import { OfferCard } from "./offer-card";

const ORDER: OfferType[] = ["student", "startup", "signup-credits", "promotion", "annual", "referral", "lifetime"];

export function DealsClient() {
  const params = useSearchParams();
  const initial = params.get("type");
  const [type, setType] = useState<string>(initial && ORDER.includes(initial as OfferType) ? initial : "all");

  const present = useMemo(
    () =>
      ORDER.map((t) => ({
        type: t,
        count: offers.filter((o) => o.type === t).length,
      })).filter((x) => x.count > 0),
    [],
  );

  const list = type === "all" ? offers : offers.filter((o) => o.type === type);

  return (
    <div className="container-page py-10">
      <div className="max-w-3xl">
        <p className="eyebrow">AI Deals and Offers</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Discounts, credits and free programs for AI tools
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Every offer lists who can use it, how long it lasts, where it applies and a link to the official source. We
          publish an offer only when a source page confirms it.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setType("all")} className={`chip ${type === "all" ? "chip-active" : ""}`}>
          <BadgePercent className="h-3.5 w-3.5" />
          All offers <span className="opacity-60">({offers.length})</span>
        </button>
        {present.map((p) => (
          <button
            key={p.type}
            type="button"
            onClick={() => setType(p.type)}
            className={`chip ${type === p.type ? "chip-active" : ""}`}
          >
            <span aria-hidden="true">{OFFER_TYPE_ICONS[p.type]}</span>
            {OFFER_TYPE_LABELS[p.type]} <span className="opacity-60">({p.count})</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="card mt-8 px-6 py-14 text-center">
          <h2 className="text-lg font-bold text-white">No verified offers in this category right now</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
            Offers in this category change often and are often regional. Check back later or browse all current offers.
          </p>
          <button type="button" onClick={() => setType("all")} className="btn-primary mt-5">
            Show all offers
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      )}

      <div className="card mt-10 flex items-start gap-3 p-5">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
        <div className="text-xs leading-relaxed text-slate-400">
          <p className="text-sm font-semibold text-white">How Lantern checks offers</p>
          <p className="mt-1">
            Each offer record stores an eligibility summary, a validity note, a region, a source URL and a last-verified
            date. We do not currently list referral benefits or lifetime deals because none are verified for the tools in
            this directory. Lantern is free and has no affiliate links in these listings.
          </p>
        </div>
      </div>
    </div>
  );
}
