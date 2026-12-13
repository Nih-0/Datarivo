import type { BlogBlock, BlogCategory, BlogPost } from "../types";
import { Draft, Rng, hashStr, countWords, slugify } from "./core";
import { padSections, extraParagraph, closingCallout } from "./shared";
import { glossaryDrafts } from "./tpl-glossary";
import { industryDrafts } from "./tpl-industry";
import { roleDrafts } from "./tpl-roles";
import { guideDrafts } from "./tpl-guides";
import { regionDrafts, signalDrafts, functionDrafts, toolDrafts } from "./tpl-misc";

export const TOTAL_POSTS = 600;

const AUTHORS: { name: string; role: string; initials: string; cats: BlogCategory[] }[] = [
  { name: "Maya Lindqvist", role: "Head of Data Research", initials: "ML", cats: ["glossary", "industry-insights", "revops"] },
  { name: "Daniel Okafor", role: "Director of Sales Strategy", initials: "DO", cats: ["sales", "go-to-market"] },
  { name: "Priya Raman", role: "Demand Generation Lead", initials: "PR", cats: ["marketing", "glossary"] },
  { name: "Lucas Ferreira", role: "Principal, Revenue Operations", initials: "LF", cats: ["revops", "sales"] },
  { name: "Hannah Weiss", role: "Privacy & Compliance Program Manager", initials: "HW", cats: ["data-compliance", "glossary"] },
  { name: "Tom Gallagher", role: "GTM Strategy Editor", initials: "TG", cats: ["go-to-market", "marketing", "industry-insights"] },
  { name: "Aisha Bello", role: "Talent Intelligence Lead", initials: "AB", cats: ["recruitment"] },
  { name: "Kenji Morita", role: "Senior Market Research Analyst", initials: "KM", cats: ["industry-insights", "go-to-market", "data-compliance"] },
];

const START = Date.UTC(2024, 0, 8);
const END = Date.UTC(2026, 11, 10);
const DAY = 86400000;

function isoDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

const EXCERPT_PADS = [" Includes practical steps and FAQs.", " Written for B2B revenue teams.", " With examples and a checklist."];

function fitExcerpt(cands: string[]): string {
  const clean = cands.map((c) => c.replace(/\s+/g, " ").trim());
  const ok = clean.find((c) => c.length >= 120 && c.length <= 170);
  if (ok) return ok;
  const short = clean.filter((c) => c.length < 120).sort((a, b) => b.length - a.length)[0];
  if (short) {
    for (const pad of EXCERPT_PADS) {
      const s = short + pad;
      if (s.length >= 120 && s.length <= 170) return s;
    }
  }
  // Too long: cut at the last clause boundary that fits.
  const base = clean.slice().sort((a, b) => a.length - b.length)[0];
  const cut = base.slice(0, 168);
  const idx = Math.max(cut.lastIndexOf(", "), cut.lastIndexOf(": "), cut.lastIndexOf("; "));
  if (idx >= 118) return base.slice(0, idx) + ".";
  const sp = cut.lastIndexOf(" ");
  return base.slice(0, sp).replace(/[,;:]$/, "") + "…";
}

function normTags(tags: string[], cat: BlogCategory): string[] {
  const out: string[] = [];
  for (const t of tags) {
    const v = t.toLowerCase().trim();
    if (v && !out.includes(v)) out.push(v);
  }
  const fill = [cat.replace(/-/g, " "), "b2b data"];
  for (const f of fill) if (out.length < 3 && !out.includes(f)) out.push(f);
  return out.slice(0, 5);
}

function finalizeBody(d: Draft): BlogBlock[] {
  const r = new Rng(`pad:${d.slug}`);
  const body = d.body.slice();
  const CLOSER = 45;
  let h2s = body.filter((b) => b.type === "h2").length;
  let words = countWords(body) + CLOSER;
  const pads = padSections(d.topic, r, d.category, 11);
  for (const sec of pads) {
    if (words >= 925) break;
    const add = countWords(sec);
    if (words + add > 1380) continue;
    const head = sec[0] as { type: "h2"; text: string; id: string };
    if (h2s < 6) {
      body.push(...sec);
      h2s++;
    } else {
      body.push({ type: "h3", text: head.text }, ...sec.slice(1));
    }
    words += add;
  }
  let guard = 0;
  while (words < 900 && guard++ < 2) {
    body.push(extraParagraph(d.topic, r));
    words = countWords(body) + CLOSER;
  }
  body.push(closingCallout(d.category, r));
  // ensure unique h2 ids
  const seen = new Map<string, number>();
  return body.map((b) => {
    if (b.type !== "h2") return b;
    const n = seen.get(b.id) ?? 0;
    seen.set(b.id, n + 1);
    return n === 0 ? b : { ...b, id: `${b.id}-${n + 1}` };
  });
}

export const FAMILY_OF = new Map<string, string>();

export function buildPosts(): BlogPost[] {
  const drafts: Draft[] = [
    ...glossaryDrafts(),
    ...industryDrafts(),
    ...roleDrafts(),
    ...guideDrafts(),
    ...regionDrafts(),
    ...signalDrafts(),
    ...functionDrafts(),
    ...toolDrafts(),
  ];
  if (drafts.length !== TOTAL_POSTS) {
    throw new Error(`blog: expected ${TOTAL_POSTS} drafts, got ${drafts.length}`);
  }

  // Deterministic interleaving for date assignment.
  const order = drafts.slice().sort((a, b) => hashStr(`date:${a.slug}`) - hashStr(`date:${b.slug}`) || (a.slug < b.slug ? -1 : 1));
  const span = (END - START) / DAY;
  const dateOf = new Map<string, string>();
  order.forEach((d, i) => {
    const offset = Math.round((i * span) / (order.length - 1));
    dateOf.set(d.slug, isoDate(START + offset * DAY));
  });

  const posts: BlogPost[] = drafts.map((d) => {
    const slug = slugify(d.slug).slice(0, 80).replace(/-+$/, "");
    const h = hashStr(slug);
    const r = new Rng(`meta:${slug}`);
    const body = finalizeBody(d);
    const words = countWords(body);
    const pool = AUTHORS.filter((a) => a.cats.includes(d.category));
    const a = (pool.length ? pool : AUTHORS)[h % (pool.length || AUTHORS.length)];
    FAMILY_OF.set(slug, d.family);
    return {
      slug,
      title: d.title,
      excerpt: fitExcerpt(r.shuffle(d.excerpts)),
      category: d.category,
      tags: normTags(d.tags, d.category),
      author: { name: a.name, role: a.role, initials: a.initials },
      date: dateOf.get(d.slug) as string,
      readMinutes: Math.max(1, Math.round(words / 220)),
      cover: { hue: hashStr(`hue:${slug}`) % 360, pattern: (hashStr(`pat:${slug}`) % 6) as 0 | 1 | 2 | 3 | 4 | 5 },
      takeaways: d.takeaways.slice(0, 4),
      body,
      faq: d.faq.slice(0, 5),
    };
  });

  posts.sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : x.slug < y.slug ? -1 : 1));
  return posts;
}
