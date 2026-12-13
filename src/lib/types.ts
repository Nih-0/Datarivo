// Shared content contracts. UI components depend only on these shapes.

export type BlogCategory =
  | "sales"
  | "marketing"
  | "recruitment"
  | "go-to-market"
  | "data-compliance"
  | "industry-insights"
  | "revops"
  | "glossary";

/** A block of article body. Rendered in order by the blog post page. */
export type BlogBlock =
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "callout"; title: string; text: string; tone?: "tip" | "warning" | "info" }
  | { type: "stat"; items: { value: string; label: string }[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string; // 120-170 chars, used for meta description + cards
  category: BlogCategory;
  tags: string[];
  author: { name: string; role: string; initials: string };
  date: string; // ISO yyyy-mm-dd
  readMinutes: number;
  /** visual seed for the generated cover art (0-359 hue offset + pattern id) */
  cover: { hue: number; pattern: 0 | 1 | 2 | 3 | 4 | 5 };
  takeaways: string[]; // 3-4 bullets
  body: BlogBlock[];
  faq: { q: string; a: string }[];
}

export interface Competitor {
  slug: string; // e.g. "zoominfo"
  name: string; // e.g. "ZoomInfo"
  tagline: string; // one line, neutral description of what they are
  category: string; // e.g. "Sales intelligence platform"
  founded?: string;
  hq?: string;
  pricingModel: string; // qualitative, e.g. "Annual contracts, quote-based"
  bestFor: string;
  strengths: string[]; // 3-5, neutral & fair
  limitations: string[]; // 3-5, neutral & fair, framed as "may" / "some users report"
  /** feature key -> support level */
  features: Record<FeatureKey, Support>;
  /** subjective 1-5 scores used in comparison charts */
  scores: Record<ScoreKey, number>;
}

export type Support = "yes" | "partial" | "no" | "addon";

export type FeatureKey =
  | "companyData"
  | "contactData"
  | "phoneNumbers"
  | "intentData"
  | "technographics"
  | "enrichmentApi"
  | "crmSync"
  | "customListBuild"
  | "humanVerified"
  | "marketResearch"
  | "globalCoverage"
  | "monthlyPlans"
  | "gdprCcpa"
  | "dedicatedSupport";

export type ScoreKey = "accuracy" | "coverage" | "ease" | "value" | "support" | "flexibility";

export interface Industry {
  slug: string;
  name: string;
  short: string;
  icon: string; // lucide icon name
  companies: string; // e.g. "1.2M+"
  contacts: string;
  titles: string[];
  useCases: string[];
}
