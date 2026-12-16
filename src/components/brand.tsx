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
      <svg viewBox="0 0 24 24" className="h-[64%] w-[64%]" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M9 5.6a3 3 0 0 1 6 0" strokeLinecap="round" />
        <rect x="6.4" y="5.6" width="11.2" height="14" rx="3.2" />
        <path
          d="M12 9.1l1.25 2.95L16.2 13.3l-2.95 1.25L12 17.5l-1.25-2.95L7.8 13.3l2.95-1.25L12 9.1Z"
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
        lantern
        <span className="text-sky">.</span>
      </span>
    </Link>
  );
}
