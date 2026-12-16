import Link from "next/link";
import { BrandMark } from "@/components/brand";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <BrandMark className="h-14 w-14 rounded-2xl" />
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white">This page is not in the directory</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
        The tool or page you asked for does not exist. Search the directory or go back to the home page.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/tools" className="btn-ghost">Browse AI tools</Link>
      </div>
    </div>
  );
}
