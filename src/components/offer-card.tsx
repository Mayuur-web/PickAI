import Link from "next/link";
import { CalendarDays, ExternalLink, Globe2, ShieldCheck, Users } from "lucide-react";
import type { Offer } from "@/lib/types";
import { toolBySlug } from "@/data/tools";
import { OFFER_TYPE_ICONS, OFFER_TYPE_LABELS, formatDate } from "@/lib/utils";

export function OfferCard({ offer }: { offer: Offer }) {
  const tool = toolBySlug[offer.toolSlug];
  return (
    <article className="card flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
          <span aria-hidden="true">{OFFER_TYPE_ICONS[offer.type]}</span>
          {OFFER_TYPE_LABELS[offer.type] ?? offer.type}
        </span>
        <span className="text-xs text-slate-500">{offer.provider}</span>
      </div>

      <h3 className="mt-3 text-base font-bold leading-snug text-white">{offer.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{offer.description}</p>

      <dl className="mt-4 space-y-2 border-t border-line/70 pt-4 text-xs">
        <div className="flex gap-2.5">
          <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky" />
          <div>
            <dt className="font-semibold text-slate-200">Eligibility</dt>
            <dd className="mt-0.5 leading-relaxed text-slate-400">{offer.eligibility}</dd>
          </div>
        </div>
        <div className="flex gap-2.5">
          <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky" />
          <div>
            <dt className="font-semibold text-slate-200">Valid</dt>
            <dd className="mt-0.5 leading-relaxed text-slate-400">{offer.validUntil}</dd>
          </div>
        </div>
        <div className="flex gap-2.5">
          <Globe2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky" />
          <div>
            <dt className="font-semibold text-slate-200">Region</dt>
            <dd className="mt-0.5 leading-relaxed text-slate-400">{offer.region}</dd>
          </div>
        </div>
      </dl>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-4 text-xs">
        <span className="inline-flex items-center gap-1 text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-mint" />
          Verified {formatDate(offer.verifiedAt)}
        </span>
        <span className="flex items-center gap-3">
          {tool && (
            <Link href={`/tools/${tool.slug}`} className="link font-semibold">
              {tool.name}
            </Link>
          )}
          <a href={offer.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm">
            Official page
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </span>
      </div>
    </article>
  );
}
