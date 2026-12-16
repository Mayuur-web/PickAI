export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function formatPrice(price: number | null) {
  if (price === null) return "Custom";
  if (price === 0) return "Free";
  return `$${price % 1 === 0 ? price.toFixed(0) : price.toFixed(2)}`;
}

/** Lowest paid monthly price in USD, or null when there is no paid plan. */
export function lowestPaidPrice(plans: { price: number | null }[]): number | null {
  const paid = plans
    .map((p) => p.price)
    .filter((p): p is number => p !== null && p > 0);
  if (paid.length === 0) return null;
  return Math.min(...paid);
}

export function hasFreeAccess(freeTypes: string[]) {
  return freeTypes.length > 0;
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export const FREE_TYPE_LABELS: Record<string, string> = {
  "completely-free": "Completely free",
  "freemium": "Freemium",
  "free-credits": "Free credits",
  "free-trial": "Free trial",
  "open-source": "Open source",
  "free-no-signup": "Free without signup",
};

export const FREE_TYPE_DESCRIPTIONS: Record<string, string> = {
  "completely-free": "No paid subscription is needed for the supported functionality.",
  "freemium": "Basic functionality is available without payment.",
  "free-credits": "Limited usage through allocated credits.",
  "free-trial": "Temporary access to paid features.",
  "open-source": "Source code is available under an open-source license.",
  "free-no-signup": "Accessible without creating an account.",
};

export const OFFER_TYPE_LABELS: Record<string, string> = {
  student: "Student discount",
  promotion: "Promotional discount",
  "signup-credits": "Signup credits",
  startup: "Startup program",
  annual: "Annual offer",
  referral: "Referral benefit",
  lifetime: "Lifetime deal",
};

export const OFFER_TYPE_ICONS: Record<string, string> = {
  student: "🎓",
  promotion: "🏷️",
  "signup-credits": "🎁",
  startup: "🚀",
  annual: "📅",
  referral: "🤝",
  lifetime: "♾️",
};

/** Very small base64url encoder/decoder that works in browser and server. */
export function encodeShare(data: unknown): string {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeShare<T>(value: string): T | null {
  try {
    const b64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as T;
  } catch {
    return null;
  }
}

export function initialsFromName(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
