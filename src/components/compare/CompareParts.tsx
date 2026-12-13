"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Minus, X, Plus, PackagePlus } from "lucide-react";
import type { Competitor, Support } from "@/lib/types";

export function VendorBadge({ c, size = 56 }: { c: Competitor; size?: number }) {
  const isUs = c.slug === "datarivo";
  const hue = [...c.slug].reduce((a, ch) => a + ch.charCodeAt(0) * 7, 0) % 360;
  return (
    <span
      className="font-display grid shrink-0 place-items-center rounded-2xl font-extrabold text-white shadow-lg"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: isUs ? "linear-gradient(135deg,#4a2cf5,#7c5cff)" : `linear-gradient(135deg,hsl(${hue} 55% 38%),hsl(${(hue + 40) % 360} 60% 52%))`,
      }}
    >
      {c.name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 2)}
    </span>
  );
}

export function SupportMark({ v }: { v: Support }) {
  const map = {
    yes: { I: Check, c: "bg-brand text-white", l: "Yes" },
    partial: { I: Minus, c: "bg-amber-100 text-amber-700", l: "Partial" },
    addon: { I: PackagePlus, c: "bg-sky-100 text-sky-700", l: "Add-on" },
    no: { I: X, c: "bg-line text-muted", l: "No" },
  }[v];
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`grid h-6 w-6 place-items-center rounded-full ${map.c}`}>
        <map.I className="h-3.5 w-3.5" />
      </span>
      <span className="hidden text-xs font-medium text-muted sm:inline">{map.l}</span>
    </span>
  );
}

export function ScoreBars({ a, b, labels }: { a: Competitor; b?: Competitor; labels: Record<string, string> }) {
  return (
    <div className="space-y-5">
      {Object.entries(labels).map(([k, l], i) => {
        const va = a.scores[k as keyof Competitor["scores"]];
        const vb = b?.scores[k as keyof Competitor["scores"]];
        return (
          <div key={k}>
            <div className="flex justify-between text-sm">
              <span className="font-medium text-ink">{l}</span>
              <span className="tabular-nums text-muted">
                <b className="text-brand">{va}</b>
                {vb !== undefined && <> · <b className="text-ink">{vb}</b></>} / 5
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              {[va, vb].filter((v) => v !== undefined).map((v, j) => (
                <div key={j} className="h-2.5 overflow-hidden rounded-full bg-line">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${((v as number) / 5) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${j === 0 ? "bg-gradient-to-r from-brand to-violet" : "bg-gradient-to-r from-ink-3 to-muted"}`}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line rounded-3xl bg-white ring-1 ring-line">
      {items.map((f, i) => (
        <div key={f.q}>
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left">
            <span className="font-semibold text-ink">{f.q}</span>
            <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
              <Plus className="h-4 w-4" />
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
