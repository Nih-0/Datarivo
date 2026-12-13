// Core utilities for the deterministic blog content engine.
// No Math.random / Date.now anywhere: every post is derived from a seed string.

import type { BlogBlock, BlogCategory } from "../types";

/** xmur3-style string hash -> 32-bit unsigned int. */
export function hashStr(input: string): number {
  let h = 1779033703 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    h = Math.imul(h ^ input.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}

/** mulberry32 PRNG. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Rng {
  private fn: () => number;
  constructor(seed: string) {
    this.fn = mulberry32(hashStr(seed));
  }
  next(): number {
    return this.fn();
  }
  /** integer in [min, max] inclusive */
  int(min: number, max: number): number {
    return min + Math.floor(this.fn() * (max - min + 1));
  }
  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.fn() * arr.length)];
  }
  chance(p: number): boolean {
    return this.fn() < p;
  }
  shuffle<T>(arr: readonly T[]): T[] {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(this.fn() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }
  sample<T>(arr: readonly T[], k: number): T[] {
    return this.shuffle(arr).slice(0, Math.min(k, arr.length));
  }
  /** Build a paragraph by picking one variant from each sentence slot. */
  para(...slots: readonly (readonly string[])[]): string {
    return slots.map((s) => this.pick(s)).join(" ");
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Lower-case the first letter unless the string starts with an acronym or proper noun-like token. */
export function lc(s: string): string {
  if (/^[A-Z][A-Z0-9]/.test(s)) return s;
  const first = s.split(/\s/)[0];
  if (/^(US|UK|EU|EV|ISO|IATF|FERPA|HIPAA|GDPR|CCPA|POS|PCI|ERP|MES|SOC|TMS|WMS|AI|ABM|CRM|IT|HR|F&I|OEM)/.test(first)) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}

export function an(word: string): string {
  if (/^[A-Z]{2,}/.test(word)) return /^[AEFHILMNORSX]/.test(word) ? `an ${word}` : `a ${word}`;
  return /^[aeiou]/i.test(word) && !/^(user|uni|eu)/i.test(word) ? `an ${word}` : `a ${word}`;
}

/** Lower-case a name but keep acronyms and mixed-case brand words (SDR, RevOps). */
export function lname(s: string): string {
  return s
    .split(" ")
    .map((w) => (/^[A-Z]{2,}/.test(w) || /[a-z][A-Z]/.test(w) ? w : w.toLowerCase()))
    .join(" ");
}

/** First n sentences of a text (splits on ". " followed by a capital letter or digit). */
export function sentences(text: string, n: number): string {
  const parts = text.split(/\.\s+(?=[A-Z0-9"'(])/);
  const out = parts.slice(0, n).join(". ");
  return /[.!?]$/.test(out) ? out : out + ".";
}

/** Title-case a phrase (small words stay lower-case, acronyms kept). */
export function titleCase(s: string): string {
  const small = new Set(["and", "or", "the", "a", "an", "of", "for", "to", "in", "on", "with"]);
  return s
    .split(" ")
    .map((w, i) => (i > 0 && small.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

/** "a, b and c" */
export function list(items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

// ---------- block builders ----------
export const h2 = (text: string): BlogBlock => ({ type: "h2", text, id: slugify(text) });
export const h3 = (text: string): BlogBlock => ({ type: "h3", text });
export const p = (text: string): BlogBlock => ({ type: "p", text });
export const ul = (items: string[]): BlogBlock => ({ type: "ul", items });
export const ol = (items: string[]): BlogBlock => ({ type: "ol", items });
export const quote = (text: string, cite?: string): BlogBlock =>
  cite ? { type: "quote", text, cite } : { type: "quote", text };
export const callout = (title: string, text: string, tone: "tip" | "warning" | "info" = "tip"): BlogBlock => ({
  type: "callout",
  title,
  text,
  tone,
});
export const stat = (items: { value: string; label: string }[]): BlogBlock => ({ type: "stat", items });
export const table = (head: string[], rows: string[][]): BlogBlock => ({ type: "table", head, rows });

/** What every family template returns before the builder adds metadata. */
export interface Draft {
  family: string;
  slug: string;
  title: string;
  category: BlogCategory;
  tags: string[];
  excerpts: string[];
  takeaways: string[];
  body: BlogBlock[];
  faq: { q: string; a: string }[];
  /** short topic label used by shared padding sections, e.g. "intent data" */
  topic: string;
}

export function blockText(b: BlogBlock): string {
  switch (b.type) {
    case "h2":
    case "h3":
    case "p":
      return b.text;
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "quote":
      return b.text + (b.cite ? " " + b.cite : "");
    case "callout":
      return b.title + " " + b.text;
    case "stat":
      return b.items.map((i) => i.value + " " + i.label).join(" ");
    case "table":
      return b.head.join(" ") + " " + b.rows.map((r) => r.join(" ")).join(" ");
  }
}

export function countWords(blocks: BlogBlock[]): number {
  let n = 0;
  for (const b of blocks) {
    const t = blockText(b).trim();
    if (t) n += t.split(/\s+/).length;
  }
  return n;
}
