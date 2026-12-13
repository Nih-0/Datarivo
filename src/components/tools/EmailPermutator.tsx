"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Copy, CopyCheck, Download, MailCheck, Sparkles } from "lucide-react";

type Parts = { first: string; last: string; middle: string; f: string; l: string; m: string };
type Pattern = { key: string; weight: number; needsMiddle?: boolean; build: (p: Parts) => string };

/** Weights approximate how often each pattern appears across B2B company domains. */
const PATTERNS: Pattern[] = [
  { key: "first.last", weight: 96, build: (p) => `${p.first}.${p.last}` },
  { key: "first", weight: 82, build: (p) => p.first },
  { key: "flast", weight: 76, build: (p) => `${p.f}${p.last}` },
  { key: "firstlast", weight: 64, build: (p) => `${p.first}${p.last}` },
  { key: "f.last", weight: 55, build: (p) => `${p.f}.${p.last}` },
  { key: "first_last", weight: 40, build: (p) => `${p.first}_${p.last}` },
  { key: "firstl", weight: 36, build: (p) => `${p.first}${p.l}` },
  { key: "last", weight: 32, build: (p) => p.last },
  { key: "first.l", weight: 30, build: (p) => `${p.first}.${p.l}` },
  { key: "lastf", weight: 26, build: (p) => `${p.last}${p.f}` },
  { key: "last.first", weight: 24, build: (p) => `${p.last}.${p.first}` },
  { key: "first.m.last", weight: 22, needsMiddle: true, build: (p) => `${p.first}.${p.m}.${p.last}` },
  { key: "lastfirst", weight: 20, build: (p) => `${p.last}${p.first}` },
  { key: "first-last", weight: 18, build: (p) => `${p.first}-${p.last}` },
  { key: "fmlast", weight: 16, needsMiddle: true, build: (p) => `${p.f}${p.m}${p.last}` },
  { key: "fl", weight: 14, build: (p) => `${p.f}${p.l}` },
  { key: "first.middle.last", weight: 12, needsMiddle: true, build: (p) => `${p.first}.${p.middle}.${p.last}` },
  { key: "last_first", weight: 11, build: (p) => `${p.last}_${p.first}` },
  { key: "last.f", weight: 10, build: (p) => `${p.last}.${p.f}` },
  { key: "firstmlast", weight: 10, needsMiddle: true, build: (p) => `${p.first}${p.m}${p.last}` },
  { key: "lfirst", weight: 9, build: (p) => `${p.l}${p.first}` },
  { key: "f_last", weight: 9, build: (p) => `${p.f}_${p.last}` },
  { key: "first_l", weight: 8, build: (p) => `${p.first}_${p.l}` },
  { key: "f.l", weight: 8, build: (p) => `${p.f}.${p.l}` },
  { key: "l.first", weight: 7, build: (p) => `${p.l}.${p.first}` },
  { key: "f.m.last", weight: 7, needsMiddle: true, build: (p) => `${p.f}.${p.m}.${p.last}` },
  { key: "f-last", weight: 6, build: (p) => `${p.f}-${p.last}` },
  { key: "fml", weight: 6, needsMiddle: true, build: (p) => `${p.f}${p.m}${p.l}` },
  { key: "last-first", weight: 5, build: (p) => `${p.last}-${p.first}` },
  { key: "last_f", weight: 5, build: (p) => `${p.last}_${p.f}` },
  { key: "firstmiddlelast", weight: 5, needsMiddle: true, build: (p) => `${p.first}${p.middle}${p.last}` },
  { key: "first-l", weight: 4, build: (p) => `${p.first}-${p.l}` },
  { key: "lf", weight: 4, build: (p) => `${p.l}${p.f}` },
  { key: "last-f", weight: 3, build: (p) => `${p.last}-${p.f}` },
  { key: "firstla", weight: 3, build: (p) => `${p.first}${p.last.slice(0, 2)}` },
];

function norm(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ß/g, "ss")
    .replace(/æ/gi, "ae")
    .replace(/ø/gi, "o")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
}

function cleanDomain(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, "")
    .replace(/^www\./, "")
    .replace(/[/?#].*$/, "")
    .replace(/^@/, "");
}

function suggestDomain(company: string) {
  const words = company
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .filter((w) => !["inc", "llc", "ltd", "limited", "corp", "corporation", "co", "gmbh", "plc", "pvt", "private", "sa", "ag", "bv", "the"].includes(w));
  return words.length ? `${words.join("")}.com` : "";
}

function label(w: number) {
  if (w >= 50) return { text: "High", cls: "text-emerald-700 bg-emerald-50 ring-emerald-200" };
  if (w >= 20) return { text: "Medium", cls: "text-amber-700 bg-amber-50 ring-amber-200" };
  return { text: "Low", cls: "text-muted bg-mist ring-line" };
}

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/10";

export function EmailPermutator() {
  const [first, setFirst] = useState("");
  const [middle, setMiddle] = useState("");
  const [last, setLast] = useState("");
  const [company, setCompany] = useState("");
  const [domainInput, setDomainInput] = useState("");
  const [domainTouched, setDomainTouched] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const domain = cleanDomain(domainTouched ? domainInput : domainInput || suggestDomain(company));

  const rows = useMemo(() => {
    const p: Parts = { first: norm(first), last: norm(last), middle: norm(middle), f: "", l: "", m: "" };
    p.f = p.first.charAt(0);
    p.l = p.last.charAt(0);
    p.m = p.middle.charAt(0);
    if (!p.first || !p.last || !domain || !domain.includes(".")) return [];
    const seen = new Set<string>();
    const out: { pattern: string; email: string; weight: number }[] = [];
    for (const pat of PATTERNS) {
      if (pat.needsMiddle && !p.middle) continue;
      const local = pat.build(p);
      const email = `${local}@${domain}`;
      if (!local || seen.has(email)) continue;
      seen.add(email);
      out.push({ pattern: pat.key, email, weight: pat.weight });
    }
    return out.sort((a, b) => b.weight - a.weight);
  }, [first, last, middle, domain]);

  const max = rows[0]?.weight ?? 1;

  function copy(text: string, id: string) {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(id);
      setTimeout(() => setCopied((c) => (c === id ? null : c)), 1400);
    });
  }

  function download() {
    const lines = ["rank,email,pattern,likelihood", ...rows.map((r, i) => `${i + 1},${r.email},${r.pattern},${label(r.weight).text}`)];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `email-permutations-${domain || "domain"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="First name">
          <input value={first} onChange={(e) => setFirst(e.target.value)} placeholder="Nihal" className={inputCls} />
        </Field>
        <Field label="Middle name / initial" hint="optional">
          <input value={middle} onChange={(e) => setMiddle(e.target.value)} placeholder="K" className={inputCls} />
        </Field>
        <Field label="Last name">
          <input value={last} onChange={(e) => setLast(e.target.value)} placeholder="Yadav" className={inputCls} />
        </Field>
        <Field label="Company name">
          <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Global Persona" className={inputCls} />
        </Field>
        <Field label="Company domain" hint={!domainTouched && !domainInput && company ? "auto-suggested" : undefined} className="sm:col-span-2">
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted">@</span>
            <input
              value={domainTouched || domainInput ? domainInput : suggestDomain(company)}
              onChange={(e) => {
                setDomainTouched(true);
                setDomainInput(e.target.value);
              }}
              onBlur={() => setDomainInput((d) => cleanDomain(d))}
              placeholder="globalpersona.com"
              className={`${inputCls} pl-8`}
            />
          </div>
        </Field>
      </div>

      {rows.length === 0 ? (
        <div className="mt-8 grid place-items-center rounded-2xl bg-mist px-6 py-12 text-center ring-1 ring-line">
          <Sparkles className="h-8 w-8 text-brand" />
          <p className="mt-3 font-semibold text-ink">Enter a first name, last name and company domain</p>
          <p className="mt-1 text-sm text-muted">We&apos;ll generate 30+ likely address patterns, ranked by how common they are in B2B.</p>
        </div>
      ) : (
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              <span className="font-semibold text-ink">{rows.length.toLocaleString("en-US")}</span> permutations for <span className="font-mono text-ink">@{domain}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => copy(rows.map((r) => r.email).join("\n"), "__all")} className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink ring-1 ring-line hover:ring-brand/40">
                {copied === "__all" ? <CopyCheck className="h-4 w-4 text-brand" /> : <Copy className="h-4 w-4" />}
                {copied === "__all" ? "Copied" : "Copy all"}
              </button>
              <button type="button" onClick={download} className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white hover:bg-ink-3">
                <Download className="h-4 w-4" /> Download CSV
              </button>
              <Link href="/tools/email-verifier" className="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white shadow-lg shadow-brand/30 hover:bg-[#3f22e6]">
                <MailCheck className="h-4 w-4" /> Verify these
              </Link>
            </div>
          </div>
          <ol className="mt-4 max-h-[34rem] divide-y divide-line overflow-y-auto rounded-2xl ring-1 ring-line">
            {rows.map((r, i) => {
              const lb = label(r.weight);
              return (
                <motion.li
                  key={r.email}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(i, 20) * 0.015 }}
                  className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 px-4 py-2.5 sm:grid-cols-[2rem_1fr_9rem_5rem_auto]"
                >
                  <span className="text-xs font-semibold text-muted">{(i + 1).toLocaleString("en-US")}</span>
                  <div className="min-w-0">
                    <p className="truncate font-mono text-sm text-ink">{r.email}</p>
                    <p className="text-xs text-muted">{r.pattern}</p>
                  </div>
                  <div className="hidden h-1.5 overflow-hidden rounded-full bg-mist sm:block">
                    <div className="h-full rounded-full bg-gradient-to-r from-brand to-cyan" style={{ width: `${Math.max(4, (r.weight / max) * 100)}%` }} />
                  </div>
                  <span className={`hidden w-fit rounded-full px-2 py-0.5 text-xs font-semibold ring-1 sm:inline ${lb.cls}`}>{lb.text}</span>
                  <button type="button" onClick={() => copy(r.email, r.email)} aria-label={`Copy ${r.email}`} className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-brand-soft hover:text-brand">
                    {copied === r.email ? <Check className="h-4 w-4 text-brand" /> : <Copy className="h-4 w-4" />}
                  </button>
                </motion.li>
              );
            })}
          </ol>
          <p className="mt-3 text-xs text-muted">Likelihood reflects typical pattern frequency across B2B domains — not a guarantee for this specific company. Verify before sending.</p>
        </div>
      )}
    </div>
  );
}

function Field({ label, hint, className = "", children }: { label: string; hint?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-ink">
        {label}
        {hint && <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[0.7rem] font-semibold text-brand">{hint}</span>}
      </span>
      {children}
    </label>
  );
}
