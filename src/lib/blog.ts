// Blog content engine: 600 deterministic, programmatically composed posts.
// Implementation lives in ./blog/*; this module exposes the public API.

import type { BlogCategory, BlogPost } from "./types";
import { buildPosts, FAMILY_OF } from "./blog/build";

export const BLOG_CATEGORIES: { slug: BlogCategory; name: string; description: string }[] = [
  { slug: "sales", name: "Sales", description: "Prospecting, cold outreach, sequences and deal strategy for modern B2B sales teams." },
  { slug: "marketing", name: "Marketing", description: "ABM, demand generation, audience targeting and signal-based campaigns that create pipeline." },
  { slug: "recruitment", name: "Recruitment", description: "Sourcing playbooks, candidate outreach and data practices for recruiters and talent teams." },
  { slug: "go-to-market", name: "Go-to-Market", description: "Market sizing, ICP definition, expansion and regional prospecting strategy for GTM leaders." },
  { slug: "data-compliance", name: "Data & Compliance", description: "Practical guides to GDPR, CCPA, CAN-SPAM, CASL and compliant B2B outreach around the world." },
  { slug: "industry-insights", name: "Industry Insights", description: "Decision-makers, prospect lists and data quality benchmarks across 30 industries." },
  { slug: "revops", name: "RevOps", description: "CRM hygiene, enrichment workflows, routing, scoring and the data layer behind revenue teams." },
  { slug: "glossary", name: "Glossary", description: "Plain-English definitions of the B2B data, sales and marketing terms revenue teams use every day." },
];

let cache: BlogPost[] | null = null;
let bySlug: Map<string, BlogPost> | null = null;

/** All 600 posts, newest first. Computed once and memoized. */
export function getAllPosts(): BlogPost[] {
  if (!cache) {
    cache = buildPosts();
    bySlug = new Map(cache.map((p) => [p.slug, p]));
  }
  return cache;
}

export function getPost(slug: string): BlogPost | undefined {
  getAllPosts();
  return bySlug!.get(slug);
}

export function getPostsByCategory(cat: BlogCategory): BlogPost[] {
  return getAllPosts().filter((p) => p.category === cat);
}

/** Related posts: same category and shared tags first, then same content family, then recency. */
export function getRelatedPosts(post: BlogPost, n = 3): BlogPost[] {
  const all = getAllPosts();
  const fam = FAMILY_OF.get(post.slug);
  const tags = new Set(post.tags);
  const t0 = Date.parse(post.date);
  return all
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      let score = 0;
      if (p.category === post.category) score += 4;
      for (const t of p.tags) if (tags.has(t)) score += 3;
      if (fam && FAMILY_OF.get(p.slug) === fam) score += 1;
      const days = Math.abs(Date.parse(p.date) - t0) / 86400000;
      score -= Math.min(days / 365, 1); // mild recency tiebreak
      return { p, score };
    })
    .sort((a, b) => b.score - a.score || (a.p.slug < b.p.slug ? -1 : 1))
    .slice(0, n)
    .map((x) => x.p);
}
