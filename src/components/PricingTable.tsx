"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

// Placeholder prices — replace with real pricing before launch.
const PLANS = [
  { n: "Starter", m: 99, d: "For founders and small teams starting outbound.", f: ["1,000 credits / month", "Verified emails", "CSV export", "Company search & filters", "Email support"], cta: "Start free sample" },
  { n: "Growth", m: 349, d: "For SDR teams that need volume and signals.", f: ["5,000 credits / month", "Direct dials & mobiles", "Buying-intent signals", "Salesforce & HubSpot sync", "Monthly CRM enrichment", "Dedicated data specialist"], cta: "Book a demo", pop: true },
  { n: "Enterprise", m: null, d: "For revenue orgs with custom data needs.", f: ["Custom credit volume", "Custom list builds", "Market research projects", "Enrichment API", "SSO & security review", "SLA & account team"], cta: "Talk to sales" },
];

export function PricingTable() {
  const [annual, setAnnual] = useState(true);
  return (
    <section className="mx-auto max-w-7xl px-5">
      <div className="mx-auto flex w-fit items-center gap-1 rounded-full bg-mist p-1 ring-1 ring-line">
        {[
          [false, "Monthly"],
          [true, "Annual · 2 months free"],
        ].map(([v, l]) => (
          <button key={String(v)} onClick={() => setAnnual(v as boolean)} className={`relative rounded-full px-5 py-2 text-sm font-semibold ${annual === v ? "text-white" : "text-ink/70"}`}>
            {annual === v && <motion.span layoutId="billing" className="absolute inset-0 rounded-full bg-ink" />}
            <span className="relative">{l as string}</span>
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.n}
            className={`relative flex flex-col rounded-[2rem] p-8 transition hover:-translate-y-1 ${
              p.pop ? "bg-ink text-white shadow-[0_40px_100px_-30px_rgba(74,44,245,0.7)] lg:scale-[1.03]" : "bg-white ring-1 ring-line"
            }`}
          >
            {p.pop && (
              <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand to-violet px-3 py-1 text-xs font-bold text-white">
                <Sparkles className="h-3.5 w-3.5" /> Most popular
              </span>
            )}
            <p className="font-display text-2xl font-bold">{p.n}</p>
            <p className={`mt-2 text-sm ${p.pop ? "text-white/60" : "text-muted"}`}>{p.d}</p>
            <div className="mt-7 flex h-16 items-end gap-1">
              {p.m ? (
                <>
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={String(annual)}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      className="font-display text-6xl font-extrabold tracking-tight"
                    >
                      ${annual ? Math.round((p.m * 10) / 12) : p.m}
                    </motion.span>
                  </AnimatePresence>
                  <span className={`mb-2 text-sm ${p.pop ? "text-white/60" : "text-muted"}`}>/ month</span>
                </>
              ) : (
                <span className="font-display text-5xl font-extrabold">Custom</span>
              )}
            </div>
            <Link
              href={p.m ? "/book-demo?sample=1" : "/contact"}
              className={`mt-7 inline-flex h-12 items-center justify-center rounded-full font-semibold transition ${
                p.pop ? "bg-brand text-white hover:bg-brand-2" : "bg-ink text-white hover:bg-brand"
              }`}
            >
              {p.cta}
            </Link>
            <ul className="mt-8 space-y-3">
              {p.f.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm">
                  <span className={`grid h-5 w-5 place-items-center rounded-full ${p.pop ? "bg-brand" : "bg-brand-soft text-brand"}`}>
                    <Check className="h-3 w-3" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-muted">Prices shown are placeholders for the demo build.</p>
    </section>
  );
}
