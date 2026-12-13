"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowUpRight, Swords, Layers, GitCompare } from "lucide-react";

type P = { slug: string; kind: "vs-datarivo" | "vs-pair" | "alternatives"; h1: string; keyword: string; a: string; b?: string };
type V = { slug: string; name: string; category: string };

const TABS = [
  { k: "vs-datarivo", l: "Datarivo vs…", I: Swords },
  { k: "alternatives", l: "Alternatives", I: Layers },
  { k: "vs-pair", l: "Head-to-head", I: GitCompare },
] as const;

export function CompareHub({ pages, vendors }: { pages: P[]; vendors: V[] }) {
  const [tab, setTab] = useState<P["kind"]>("vs-datarivo");
  const [q, setQ] = useState("");
  const [vendor, setVendor] = useState<string | null>(null);
  const [left, setLeft] = useState(vendors[0].slug);
  const [right, setRight] = useState(vendors[1].slug);

  const list = useMemo(() => {
    const s = q.toLowerCase().trim();
    return pages.filter(
      (p) =>
        p.kind === tab &&
        (!s || p.keyword.includes(s) || p.h1.toLowerCase().includes(s)) &&
        (!vendor || p.a === vendor || p.b === vendor),
    );
  }, [pages, tab, q, vendor]);

  const pairSlug = useMemo(() => {
    if (left === right) return null;
    return pages.find((p) => p.kind === "vs-pair" && ((p.a === left && p.b === right) || (p.a === right && p.b === left)))?.slug ?? null;
  }, [left, right, pages]);

  return (
    <section className="mx-auto max-w-7xl px-5 pb-16">
      {/* builder */}
      <div className="noise relative overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand/50 blur-[100px]" />
        <p className="relative font-display text-2xl font-bold">Build your own comparison</p>
        <div className="relative mt-6 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto]">
          {[
            [left, setLeft],
            [right, setRight],
          ].map(([val, set], i) => (
            <select
              key={i}
              value={val as string}
              onChange={(e) => (set as (v: string) => void)(e.target.value)}
              className={`rounded-xl bg-white/10 px-4 py-3.5 font-medium text-white ring-1 ring-white/15 focus:outline-none focus:ring-brand-3 ${i === 1 ? "md:order-3" : ""}`}
            >
              {vendors.map((v) => (
                <option key={v.slug} value={v.slug} className="text-ink">
                  {v.name}
                </option>
              ))}
            </select>
          ))}
          <span className="font-display mx-auto grid h-11 w-11 place-items-center rounded-full bg-white text-sm font-extrabold text-ink md:order-2">VS</span>
          <Link
            href={pairSlug ? `/compare/${pairSlug}` : "#"}
            aria-disabled={!pairSlug}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold md:order-4 ${
              pairSlug ? "bg-brand hover:bg-brand-2" : "pointer-events-none bg-white/10 text-white/40"
            }`}
          >
            Compare <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* tabs + search */}
      <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-1 rounded-full bg-mist p-1 ring-1 ring-line">
          {TABS.map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${tab === t.k ? "text-white" : "text-ink/70 hover:text-ink"}`}
            >
              {tab === t.k && <motion.span layoutId="cmp-tab" className="absolute inset-0 rounded-full bg-brand" />}
              <t.I className="relative h-4 w-4" />
              <span className="relative">{t.l}</span>
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 ring-1 ring-line focus-within:ring-brand md:w-80">
          <Search className="h-4 w-4 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search e.g. apollo vs lusha" className="w-full bg-transparent text-sm focus:outline-none" />
        </label>
      </div>

      <div className="thin-scroll mt-5 flex gap-2 overflow-x-auto pb-2">
        <button onClick={() => setVendor(null)} className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${!vendor ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-line"}`}>
          All vendors
        </button>
        {vendors.map((v) => (
          <button
            key={v.slug}
            onClick={() => setVendor(vendor === v.slug ? null : v.slug)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition ${vendor === v.slug ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-line hover:ring-brand"}`}
          >
            {v.name}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted">{list.length} pages</p>
      <motion.div layout className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
              <Link
                href={`/compare/${p.slug}`}
                className="group flex h-full items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-25px_rgba(74,44,245,0.6)] hover:ring-brand/40"
              >
                <span>
                  <span className="block font-semibold text-ink group-hover:text-brand">{p.h1}</span>
                  <span className="text-xs text-muted">{p.keyword}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
