import Link from "next/link";
import { BrandLockup } from "./brand";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-ink-2/60">
      <div className="h-1 w-full bg-[linear-gradient(90deg,#6366f1,#14b8a6,#f43f5e,#f59e0b)]" />
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <BrandLockup />
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Pick the right AI tool without twenty open tabs. PickAI keeps pricing, free-plan details, alternatives and
            offers together in one clear place.
          </p>
          <p className="mt-4 max-w-md rounded-xl border border-amber-400/25 bg-amber-400/10 p-3 text-xs leading-relaxed text-amber-100">
            MVP notice: the listings use seed data with verification dates. Prices, limits and offers change often.
            Always confirm details on the provider&apos;s official page before you pay.
          </p>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link href="/tools" className="hover:text-sky">All AI tools</Link></li>
            <li><Link href="/free" className="hover:text-sky">Free AI finder</Link></li>
            <li><Link href="/alternatives" className="hover:text-sky">Alternatives finder</Link></li>
            <li><Link href="/deals" className="hover:text-sky">Deals &amp; offers</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Use it</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link href="/compare" className="hover:text-sky">Compare tools</Link></li>
            <li><Link href="/stacks" className="hover:text-sky">AI stack builder</Link></li>
            <li><Link href="/favorites" className="hover:text-sky">Saved tools</Link></li>
            <li><Link href="/tools?free=1" className="hover:text-sky">Tools with free plans</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5">
        <div className="container-page flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} PickAI. Free to use for discovery and comparison.</p>
          <p>PickAI does not host or provide AI models. It links to official provider websites.</p>
        </div>
      </div>
    </footer>
  );
}
