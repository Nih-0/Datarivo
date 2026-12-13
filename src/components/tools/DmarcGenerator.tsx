"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Eye, ShieldAlert, ShieldCheck, ShieldOff } from "lucide-react";

type Policy = "none" | "quarantine" | "reject";
type Align = "r" | "s";
type Fo = "0" | "1" | "d" | "s";

const POLICIES: { v: Policy; title: string; body: string; Icon: typeof Eye }[] = [
  { v: "none", title: "None (monitor)", body: "Deliver everything, just send reports. Start here to discover every service sending as your domain.", Icon: Eye },
  { v: "quarantine", title: "Quarantine", body: "Mail that fails DMARC goes to spam/junk. The safe middle step once legitimate senders pass.", Icon: ShieldAlert },
  { v: "reject", title: "Reject", body: "Mail that fails DMARC is refused outright. Full protection against direct-domain spoofing.", Icon: ShieldCheck },
];

const FO: { v: Fo; label: string; hint: string }[] = [
  { v: "0", label: "fo=0", hint: "Report if both SPF and DKIM fail (default)" },
  { v: "1", label: "fo=1", hint: "Report if either SPF or DKIM fails (recommended)" },
  { v: "d", label: "fo=d", hint: "Report on any DKIM failure" },
  { v: "s", label: "fo=s", hint: "Report on any SPF failure" },
];

const HOSTS: Record<string, string[]> = {
  Cloudflare: [
    "Open the Cloudflare dashboard, select your domain and go to DNS → Records.",
    "Click “Add record” and choose type TXT.",
    "Name: _dmarc (Cloudflare appends your domain automatically).",
    "Content: paste the record value exactly as generated. TTL: Auto.",
    "Save, then re-check with our MX record checker after a few minutes.",
  ],
  GoDaddy: [
    "Sign in to GoDaddy, open My Products → your domain → DNS (Manage DNS).",
    "Click “Add New Record” and select TXT.",
    "Name: _dmarc",
    "Value: paste the generated record value. TTL: 1 hour (default) is fine.",
    "Save. GoDaddy changes typically propagate within an hour.",
  ],
  Namecheap: [
    "Go to Domain List → Manage next to your domain → Advanced DNS.",
    "Under Host Records click “Add New Record” and choose TXT Record.",
    "Host: _dmarc",
    "Value: paste the generated record value. TTL: Automatic.",
    "Click the green check mark to save the record.",
  ],
  "Squarespace (Google Domains)": [
    "Open Squarespace Domains, select your domain and go to DNS → DNS Settings.",
    "Under Custom Records click “Add record”.",
    "Host: _dmarc, Type: TXT.",
    "Data: paste the generated record value and leave TTL at the default.",
    "Save. If you migrated from Google Domains, check an old _dmarc record isn't already present.",
  ],
};

const ROLLOUT: { when: string; title: string; body: string; p: Policy; pct: number }[] = [
  { when: "Weeks 0–2", title: "Monitor", body: "p=none with rua reporting. Identify every legitimate sender (CRM, help desk, billing) and fix SPF/DKIM for each.", p: "none", pct: 100 },
  { when: "Weeks 3–4", title: "Quarantine a slice", body: "p=quarantine at pct=25. Watch reports for legitimate mail landing in spam before widening.", p: "quarantine", pct: 25 },
  { when: "Weeks 5–6", title: "Quarantine all", body: "p=quarantine at pct=100 once aggregate reports show >98% of your volume passing.", p: "quarantine", pct: 100 },
  { when: "Week 8+", title: "Reject", body: "p=reject at pct=100. Spoofed mail is refused; keep monitoring reports for new senders.", p: "reject", pct: 100 },
];

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/10";

function cleanDomain(s: string) {
  return s.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").replace(/^www\./, "").replace(/[/?#:].*$/, "").replace(/\.$/, "");
}

function mailtos(s: string) {
  return s
    .split(/[\s,;]+/)
    .map((e) => e.trim().replace(/^mailto:/i, ""))
    .filter(Boolean);
}

const emailRe = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export function DmarcGenerator() {
  const [domain, setDomain] = useState("");
  const [p, setP] = useState<Policy>("none");
  const [sp, setSp] = useState<"inherit" | Policy>("inherit");
  const [pct, setPct] = useState(100);
  const [rua, setRua] = useState("");
  const [ruf, setRuf] = useState("");
  const [adkim, setAdkim] = useState<Align>("r");
  const [aspf, setAspf] = useState<Align>("r");
  const [fo, setFo] = useState<Fo[]>(["1"]);
  const [host, setHost] = useState("Cloudflare");
  const [copied, setCopied] = useState<string | null>(null);

  const d = cleanDomain(domain) || "yourdomain.com";
  const ruaList = mailtos(rua);
  const rufList = mailtos(ruf);
  const badEmails = [...ruaList, ...rufList].filter((e) => !emailRe.test(e));

  const tags = [`v=DMARC1`, `p=${p}`];
  if (sp !== "inherit") tags.push(`sp=${sp}`);
  if (pct < 100) tags.push(`pct=${pct}`);
  if (ruaList.length) tags.push(`rua=${ruaList.map((e) => `mailto:${e}`).join(",")}`);
  if (rufList.length) {
    tags.push(`ruf=${rufList.map((e) => `mailto:${e}`).join(",")}`);
    if (fo.length && !(fo.length === 1 && fo[0] === "0")) tags.push(`fo=${fo.join(":")}`);
  }
  if (adkim === "s") tags.push("adkim=s");
  if (aspf === "s") tags.push("aspf=s");
  const value = tags.join("; ");
  const hostName = `_dmarc.${d}`;

  function copy(text: string, id: string) {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(id);
      setTimeout(() => setCopied((c) => (c === id ? null : c)), 1400);
    });
  }

  const copyBtn = (text: string, id: string) => (
    <button type="button" onClick={() => copy(text, id)} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 text-xs font-semibold text-white ring-1 ring-white/15 hover:bg-white/20">
      {copied === id ? <Check className="h-3.5 w-3.5 text-lime" /> : <Copy className="h-3.5 w-3.5" />}
      {copied === id ? "Copied" : "Copy"}
    </button>
  );

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
        {/* Form */}
        <div className="space-y-6">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink">Domain</span>
            <input value={domain} onChange={(e) => setDomain(e.target.value)} onBlur={() => setDomain((v) => cleanDomain(v))} spellCheck={false} placeholder="yourdomain.com" className={inputCls} />
          </label>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-ink">Policy (p)</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {POLICIES.map((o) => (
                <button
                  key={o.v}
                  type="button"
                  onClick={() => setP(o.v)}
                  aria-pressed={p === o.v}
                  className={`rounded-2xl p-4 text-left ring-1 transition ${p === o.v ? "bg-brand-soft ring-2 ring-brand" : "bg-white ring-line hover:ring-brand/40"}`}
                >
                  <o.Icon className={`h-5 w-5 ${p === o.v ? "text-brand" : "text-muted"}`} />
                  <p className="mt-2 text-sm font-semibold text-ink">{o.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{o.body}</p>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">Subdomain policy (sp)</span>
              <select value={sp} onChange={(e) => setSp(e.target.value as "inherit" | Policy)} className={inputCls}>
                <option value="inherit">Same as main policy</option>
                <option value="none">none</option>
                <option value="quarantine">quarantine</option>
                <option value="reject">reject</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 flex items-center justify-between text-sm font-semibold text-ink">
                Percentage (pct)
                <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs text-brand">{pct.toLocaleString("en-US")}%</span>
              </span>
              <input type="range" min={1} max={100} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="mt-4 w-full accent-[#4a2cf5]" />
              <span className="mt-1 block text-xs text-muted">Share of failing mail the policy applies to.</span>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">Aggregate reports (rua)</span>
              <input value={rua} onChange={(e) => setRua(e.target.value)} spellCheck={false} placeholder={`dmarc@${d}`} className={inputCls} />
              <span className="mt-1 block text-xs text-muted">Daily XML summaries. Separate multiple with commas.</span>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">Forensic reports (ruf)</span>
              <input value={ruf} onChange={(e) => setRuf(e.target.value)} spellCheck={false} placeholder="optional" className={inputCls} />
              <span className="mt-1 block text-xs text-muted">Per-message failure samples. Few providers send these.</span>
            </label>
          </div>
          {badEmails.length > 0 && <p className="-mt-3 text-xs font-semibold text-rose-600">Check these addresses: {badEmails.join(", ")}</p>}

          <div className="grid gap-4 sm:grid-cols-2">
            {([
              ["DKIM alignment (adkim)", adkim, setAdkim],
              ["SPF alignment (aspf)", aspf, setAspf],
            ] as const).map(([lbl, val, set]) => (
              <div key={lbl}>
                <span className="mb-1.5 block text-sm font-semibold text-ink">{lbl}</span>
                <div className="inline-flex rounded-full bg-mist p-1 ring-1 ring-line">
                  {(["r", "s"] as Align[]).map((a) => (
                    <button key={a} type="button" onClick={() => set(a)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${val === a ? "bg-brand text-white" : "text-muted hover:text-ink"}`}>
                      {a === "r" ? "Relaxed" : "Strict"}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <fieldset className={rufList.length ? "" : "opacity-50"}>
            <legend className="mb-2 text-sm font-semibold text-ink">Failure reporting options (fo) {!rufList.length && <span className="font-normal text-muted">— requires a ruf address</span>}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {FO.map((o) => {
                const on = fo.includes(o.v);
                return (
                  <label key={o.v} className={`flex cursor-pointer items-start gap-3 rounded-xl p-3 ring-1 ${on ? "bg-brand-soft ring-brand/30" : "bg-white ring-line"}`}>
                    <input
                      type="checkbox"
                      disabled={!rufList.length}
                      checked={on}
                      onChange={() => setFo((cur) => (on ? cur.filter((x) => x !== o.v) : [...cur, o.v]))}
                      className="mt-0.5 h-4 w-4 accent-[#4a2cf5]"
                    />
                    <span>
                      <span className="block font-mono text-sm font-semibold text-ink">{o.label}</span>
                      <span className="block text-xs text-muted">{o.hint}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Output */}
        <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-ink p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-3">Your DMARC record</p>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-xs text-white/60">Host / Name</dt>
                <dd className="mt-1 flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
                  <code className="break-all font-mono text-sm">{hostName}</code>
                  {copyBtn("_dmarc", "host")}
                </dd>
                <p className="mt-1 text-[0.7rem] text-white/50">Most DNS hosts want just <code>_dmarc</code> — they append the domain.</p>
              </div>
              <div>
                <dt className="text-xs text-white/60">Type</dt>
                <dd className="mt-1 rounded-xl bg-white/5 px-3 py-2 font-mono text-sm ring-1 ring-white/10">TXT</dd>
              </div>
              <div>
                <dt className="text-xs text-white/60">Value</dt>
                <dd className="mt-1 flex items-start justify-between gap-3 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
                  <AnimatePresence mode="wait">
                    <motion.code key={value} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="break-all font-mono text-sm text-lime">{value}</motion.code>
                  </AnimatePresence>
                  {copyBtn(value, "value")}
                </dd>
              </div>
            </dl>
            {!ruaList.length && <p className="mt-4 rounded-xl bg-amber-400/10 px-3 py-2 text-xs text-amber-200 ring-1 ring-amber-300/20">Tip: add a rua address — without reports you can&apos;t safely move toward enforcement.</p>}
            {p === "reject" && !ruaList.length && (
              <p className="mt-2 flex items-start gap-2 rounded-xl bg-rose-400/10 px-3 py-2 text-xs text-rose-200 ring-1 ring-rose-300/20">
                <ShieldOff className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Jumping straight to p=reject without monitoring can block legitimate mail.
              </p>
            )}
          </div>

          <div className="rounded-3xl bg-mist p-6 ring-1 ring-line">
            <p className="text-sm font-semibold text-ink">Recommended rollout</p>
            <ol className="relative mt-4 space-y-4 border-l-2 border-line pl-5">
              {ROLLOUT.map((r) => {
                const active = p === r.p && pct === r.pct;
                return (
                  <li key={r.when} className="relative">
                    <span className={`absolute -left-[1.72rem] top-1 h-3 w-3 rounded-full ring-4 ring-mist ${active ? "bg-brand" : "bg-line"}`} />
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">{r.when}</p>
                        <p className="text-sm font-semibold text-ink">{r.title} <span className="font-mono text-xs text-brand">p={r.p}{r.pct < 100 ? `; pct=${r.pct}` : ""}</span></p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">{r.body}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setP(r.p);
                          setPct(r.pct);
                        }}
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${active ? "bg-brand text-white ring-brand" : "bg-white text-ink ring-line hover:ring-brand/40"}`}
                      >
                        {active ? "Applied" : "Apply"}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      {/* DNS host steps */}
      <div className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-line">
        <p className="font-display text-lg font-extrabold text-ink">Add it at your DNS host</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.keys(HOSTS).map((h) => (
            <button key={h} type="button" onClick={() => setHost(h)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${host === h ? "bg-ink text-white" : "bg-mist text-muted ring-1 ring-line hover:text-ink"}`}>
              {h}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.ol key={host} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 space-y-3">
            {HOSTS[host].map((s, i) => (
              <li key={s} className="flex gap-3 text-sm text-ink">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand">{(i + 1).toLocaleString("en-US")}</span>
                <span className="pt-0.5 leading-relaxed">{s}</span>
              </li>
            ))}
          </motion.ol>
        </AnimatePresence>
        <p className="mt-5 text-xs text-muted">Only one DMARC record may exist per domain — edit the existing _dmarc TXT record if you already have one rather than adding a second.</p>
      </div>
    </div>
  );
}
