export type FreeAccessType =
  | "completely-free"
  | "freemium"
  | "free-credits"
  | "free-trial"
  | "open-source"
  | "free-no-signup";

export interface Category {
  id: string;
  name: string;
  short: string;
  description: string;
}

export interface Plan {
  name: string;
  /** Monthly price in USD. 0 = free. null = custom pricing. */
  price: number | null;
  billingNote: string;
  highlights: string[];
}

export interface FreeTier {
  summary: string;
  limits: string;
}

export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  tags: string[];
  features: string[];
  platforms: string[];
  freeTypes: FreeAccessType[];
  freeTier: FreeTier | null;
  plans: Plan[];
  usageLimits: string;
  exportCapabilities: string;
  commercialUse: string;
  restrictions: string;
  website: string;
  sourceUrl: string;
  verifiedAt: string;
  logoTint: string;
  monogram: string;
  alternatives: string[];
  featured?: boolean;
}

export type OfferType =
  | "student"
  | "promotion"
  | "signup-credits"
  | "startup"
  | "annual"
  | "referral"
  | "lifetime";

export interface Offer {
  id: string;
  title: string;
  provider: string;
  toolSlug: string;
  type: OfferType;
  description: string;
  eligibility: string;
  validUntil: string;
  region: string;
  sourceUrl: string;
  verifiedAt: string;
}

export interface Review {
  id: string;
  toolSlug: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface Stack {
  id: string;
  name: string;
  description: string;
  toolSlugs: string[];
  createdAt: string;
}
