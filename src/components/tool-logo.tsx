import { cn } from "@/lib/utils";

export function ToolLogo({
  monogram,
  tint,
  size = "md",
}: {
  monogram: string;
  tint: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims = size === "sm" ? "h-7 w-7 text-[10px]" : size === "lg" ? "h-14 w-14 text-base" : "h-10 w-10 text-xs";
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl font-bold tracking-tight text-white ring-1 ring-white/15",
        dims,
      )}
      style={{
        background: `linear-gradient(135deg, ${tint}44, ${tint}18)`,
        color: tint,
      }}
    >
      {monogram}
    </span>
  );
}
