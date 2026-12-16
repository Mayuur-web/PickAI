import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[10px] bg-brand text-on-brand ring-1 ring-on-brand/10",
        className ?? "h-9 w-9",
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[66%] w-[66%]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5.2 12.8l4.2 4.2L18.6 7.6" />
        <path
          d="M18.4 3.9l.5 1.35 1.35.5-1.35.5-.5 1.35-.5-1.35-1.35-.5 1.35-.5.5-1.35Z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    </span>
  );
}

export function BrandLockup({
  className,
  markClassName,
  onClick,
}: {
  className?: string;
  markClassName?: string;
  onClick?: () => void;
}) {
  return (
    <Link href="/" onClick={onClick} className={cn("flex shrink-0 items-center gap-2.5", className)}>
      <BrandMark className={markClassName} />
      <span className="text-[19px] font-extrabold leading-none tracking-[-0.03em] text-white">
        Pick<span className="text-sky">AI</span>
      </span>
    </Link>
  );
}
