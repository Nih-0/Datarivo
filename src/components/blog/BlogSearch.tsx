"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Loader2 } from "lucide-react";

type Item = { s: string; t: string; c: string };

/** Client-side search over a static index served from /search-index.json */
export function BlogSearch() {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState<Item[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [focus, setFocus] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  const load = () => {
    if (idx || loading) return;
    setLoading(true);
    fetch("/search-index.json")
      .then((r) => r.json())
      .then((d: Item[]) => setIdx(d))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const h = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setFocus(false);
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = idx && terms.length ? idx.filter((i) => terms.every((t) => i.t.toLowerCase().includes(t) || i.c.includes(t))).slice(0, 8) : [];

  return (
    <div ref={box} className="relative lg:w-96">
      <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 ring-1 ring-line focus-within:ring-2 focus-within:ring-brand">
        {loading ? <Loader2 className="h-4 w-4 animate-spin text-muted" /> : <Search className="h-4 w-4 text-muted" />}
        <input
          value={q}
          onFocus={() => {
            load();
            setFocus(true);
          }}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search 600+ articles…"
          className="w-full bg-transparent text-sm focus:outline-none"
        />
      </label>
      <AnimatePresence>
        {focus && terms.length > 0 && idx && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute right-0 z-30 mt-2 w-full overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-20px_rgba(7,10,31,0.35)] ring-1 ring-black/5"
          >
            {results.length ? (
              results.map((r) => (
                <Link key={r.s} href={`/blog/${r.s}`} className="block border-b border-line px-4 py-3 text-sm last:border-0 hover:bg-brand-soft/60">
                  <span className="font-medium text-ink">{r.t}</span>
                  <span className="mt-0.5 block text-xs uppercase tracking-wider text-muted">{r.c.replace("-", " ")}</span>
                </Link>
              ))
            ) : (
              <p className="px-4 py-4 text-sm text-muted">No articles match “{q}”.</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
