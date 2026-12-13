import type { MetadataRoute } from "next";
import { getAllPosts, BLOG_CATEGORIES } from "@/lib/blog";
import { getAllComparisons } from "@/lib/competitors";
import { SITE, SOLUTIONS, INDUSTRIES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority = 0.6, lastModified?: string): MetadataRoute.Sitemap[number] => ({ url: `${SITE.url}${p}`, priority, ...(lastModified ? { lastModified } : {}) });
  return [
    u("/", 1),
    ...["/solutions", "/industries", "/compare", "/pricing", "/blog", "/about", "/contact", "/book-demo", "/tools", "/mailboxes", "/academy"].map((p) => u(p, 0.9)),
    ...["email-verifier", "mailbox-calculator", "email-permutator", "mx-record-checker", "dmarc-generator"].map((t) => u(`/tools/${t}`, 0.8)),
    ...SOLUTIONS.map((s) => u(`/solutions/${s.slug}`, 0.85)),
    ...INDUSTRIES.map((i) => u(`/industries/${i.slug}`, 0.85)),
    ...getAllComparisons().map((c) => u(`/compare/${c.slug}`, c.kind === "vs-pair" ? 0.5 : 0.8)),
    ...BLOG_CATEGORIES.map((c) => u(`/blog/category/${c.slug}`, 0.6)),
    ...getAllPosts().map((p) => u(`/blog/${p.slug}`, 0.6, p.date)),
  ];
}
