"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight, BadgeCheck, CheckCircle2, Clock, FileLock2, Globe2, Inbox, Mail, Phone, Radar, Scale,
  ShieldCheck, Sparkles, Target, Trophy, UserRoundX, Workflow, Zap,
} from "lucide-react";
import { Eyebrow } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Icon } from "../ui/Icon";
import { FREE_TOOLS } from "@/lib/site";
import { BrandMark as BM } from "../ui/BrandLogo";
import { brand } from "@/lib/brands";

function BrandMark({ name, size }: { name: string; size?: number }) {
  return <BM b={brand(name)} size={size} />;
}

/* ------------------------------------------------------------------ */
/* Use-case tabs                                                       */
/* ------------------------------------------------------------------ */
const CASES = [
  {
    key: "prospecting",
    label: "Prospecting",
    icon: Target,
    title: "Build lists that match your ICP, not someone else's.",
    body: "Tell us who you sell to. We filter by industry, headcount, revenue, tech stack, geography and seniority, then hand-check the edge cases before the list reaches your reps.",
    points: ["Decision-makers and buying committees", "Verified work email + direct dial", "Delivered as CSV or synced to your CRM"],
    metric: { v: "48h", l: "average turnaround for a custom list" },
  },
  {
    key: "enrichment",
    label: "CRM enrichment",
    icon: Sparkles,
    title: "Fix the records you already paid for.",
    body: "Send us your CRM export. We fill missing titles, phones and firmographics, flag people who changed jobs and remove dead contacts, so routing and scoring work again.",
    points: ["60+ attributes appended per record", "Job-change and bounce flags", "Before/after quality report"],
    metric: { v: "92%", l: "typical match rate on B2B CRM exports" },
  },
  {
    key: "intent",
    label: "Buying intent",
    icon: Radar,
    title: "Reach accounts while they're actually looking.",
    body: "We combine hiring, funding, tech-install and topic research signals into a weekly list of in-market accounts, each with the reason it surfaced.",
    points: ["Weekly in-market account list", "Signal + date for every account", "Contacts for the buying committee"],
    metric: { v: "2.4x", l: "higher reply rate vs. untargeted lists" },
  },
  {
    key: "infra",
    label: "Cold email infra",
    icon: Inbox,
    title: "Land in the inbox, not the promotions tab.",
    body: "Pre-warmed Google Workspace, Microsoft 365 and private SMTP mailboxes with SPF, DKIM and DMARC configured for you, plus a calculator to size the setup.",
    points: ["Mailboxes ready in 21 days", "DNS configured within 2 hours", "Replacement if a mailbox burns"],
    metric: { v: "$2.50", l: "per mailbox / month, from" },
    href: "/mailboxes",
  },
  {
    key: "research",
    label: "Market research",
    icon: Globe2,
    title: "Map a niche market in days, not quarters.",
    body: "Our researchers size TAM, build account maps and profile competitors for markets the big databases don't cover well.",
    points: ["TAM / SAM / SOM sizing", "Account and org-chart mapping", "Analyst-written summary"],
    metric: { v: "9 days", l: "to map 640 accounts for a biotech client" },
  },
] as const;

function CaseVisual({ k }: { k: string }) {
  const rows = [
    ["Rachel Moreno", "Head of Sales", "Zestly", 98],
    ["Arjun Mehta", "Founder & CEO", "Zendex", 96],
    ["Claire Whitfield", "VP Bus. Dev.", "Kovalent Labs", 94],
    ["Ben Halvorsen", "RevOps Manager", "Fieldstack", 91],
  ] as const;
  if (k === "infra")
    return (
      <div className="space-y-2.5">
        {[
          ["rachel@tryzestly.com", "Google Workspace", 100],
          ["r.moreno@getzestly.com", "Google Workspace", 86],
          ["rachel@zestlyhq.com", "Microsoft 365", 64],
          ["team@zestly-mail.com", "Private SMTP", 38],
        ].map(([m, p, w]) => (
          <div key={m as string} className="rounded-xl bg-white p-3.5 ring-1 ring-line">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-ink">{m}</span>
              <span className="text-xs text-muted">{p}</span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist">
                <motion.div initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 1, ease: "easeOut" }} className="h-full rounded-full bg-gradient-to-r from-brand to-cyan" />
              </div>
              <span className="w-24 text-right text-xs font-semibold text-emerald-600">{w === 100 ? "Ready" : `Warming ${w}%`}</span>
            </div>
          </div>
        ))}
      </div>
    );
  if (k === "intent")
    return (
      <div className="space-y-2.5">
        {[
          ["Lumora Health", "Hiring 4 SDRs", "2d ago", 92],
          ["Tidewell Logistics", "Raised Series A", "5d ago", 88],
          ["Orbitly", "Researching 'data enrichment'", "1w ago", 81],
          ["Ferrocraft", "Installed HubSpot", "1w ago", 74],
        ].map(([c, s, t, sc]) => (
          <div key={c as string} className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-line">
            <BrandMark name={c as string} size={28} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">{c}</p>
              <p className="text-xs text-muted">{s} · {t}</p>
            </div>
            <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand">{sc}</span>
          </div>
        ))}
      </div>
    );
  if (k === "research")
    return (
      <div className="grid grid-cols-3 gap-2.5">
        {[
          ["TAM", "12,480", "accounts"],
          ["SAM", "3,215", "accounts"],
          ["SOM", "640", "accounts"],
        ].map(([a, b, c]) => (
          <div key={a} className="rounded-xl bg-white p-4 ring-1 ring-line">
            <p className="text-xs font-semibold text-muted">{a}</p>
            <p className="font-display mt-1 text-2xl font-extrabold text-ink">{b}</p>
            <p className="text-xs text-muted">{c}</p>
          </div>
        ))}
        <div className="col-span-3 rounded-xl bg-white p-4 ring-1 ring-line">
          {[["Contract research labs", 46], ["Diagnostics", 28], ["Biomanufacturing", 18], ["Other", 8]].map(([l, v]) => (
            <div key={l as string} className="mb-2 last:mb-0">
              <div className="flex justify-between text-xs"><span className="text-ink">{l}</span><span className="text-muted">{v}%</span></div>
              <div className="mt-1 h-1.5 rounded-full bg-mist"><motion.div initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.9 }} className="h-full rounded-full bg-brand" /></div>
            </div>
          ))}
        </div>
      </div>
    );
  return (
    <div className="overflow-hidden rounded-xl bg-white ring-1 ring-line">
      <div className="grid grid-cols-[1.3fr_1fr_auto] gap-3 border-b border-line bg-mist px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-muted">
        <span>Contact</span><span>Company</span><span>{k === "enrichment" ? "Status" : "Fit"}</span>
      </div>
      {rows.map(([n, r, c, s], i) => (
        <motion.div
          key={n}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="grid grid-cols-[1.3fr_1fr_auto] items-center gap-3 border-b border-line px-4 py-3 last:border-0"
        >
          <span>
            <span className="block text-sm font-semibold text-ink">{n}</span>
            <span className="block text-xs text-muted">{r}</span>
          </span>
          <span className="flex items-center gap-2 text-sm text-ink"><BrandMark name={c} size={18} />{c}</span>
          {k === "enrichment" ? (
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">+{7 - i} fields</span>
          ) : (
            <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-bold text-brand">{s}</span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export function UseCaseTabs() {
  const [active, setActive] = useState<string>(CASES[0].key);
  const c = CASES.find((x) => x.key === active)!;
  return (
    <section className="mx-auto max-w-7xl px-5 py-28">
      <Reveal className="text-center">
        <Eyebrow>Use cases</Eyebrow>
        <h2 className="font-display mx-auto mt-5 max-w-3xl text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.05] text-ink">
          Pipeline from every <span className="text-gradient">use case</span>.
        </h2>
      </Reveal>
      <div className="thin-scroll mx-auto mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-mist p-1.5 ring-1 ring-line">
        {CASES.map((x) => (
          <button
            key={x.key}
            onClick={() => setActive(x.key)}
            className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
              active === x.key ? "text-white" : "text-ink/70 hover:text-ink"
            }`}
          >
            {active === x.key && <motion.span layoutId="case-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", damping: 30, stiffness: 350 }} />}
            <x.icon className="relative h-4 w-4" />
            <span className="relative">{x.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-10 overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
        <AnimatePresence mode="wait">
          <motion.div
            key={c.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-2"
          >
            <div className="p-8 sm:p-12">
              <h3 className="font-display text-3xl font-extrabold leading-tight text-ink">{c.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{c.body}</p>
              <ul className="mt-6 space-y-3">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand" /> {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-line pt-6">
                <div>
                  <p className="font-display text-4xl font-extrabold text-ink">{c.metric.v}</p>
                  <p className="text-sm text-muted">{c.metric.l}</p>
                </div>
                <Link
                  href={"href" in c ? c.href : "/book-demo"}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-[#3f22e6]"
                >
                  {"href" in c ? "See mailboxes" : "Get a free sample"} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="relative bg-gradient-to-br from-brand-soft via-white to-cyan/10 p-8 sm:p-12">
              <div className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative">
                <CaseVisual k={c.key} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What's inside a record + compliance                                 */
/* ------------------------------------------------------------------ */
export function DataRecord() {
  const fields = [
    ["Full name", "Rachel Moreno", 99],
    ["Job title", "Head of Sales", 97],
    ["Work email", "rachel@zestly.co", 98],
    ["Direct dial", "+1 (512) 555-0148", 91],
    ["Company", "Zestly · 84 employees", 99],
    ["Tech stack", "HubSpot, Toast, Slack", 88],
  ] as const;
  return (
    <section className="bg-mist py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Data quality</Eyebrow>
          <h2 className="font-display mt-5 text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-[1.05] text-ink">
            Every field scored. Every record dated.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            You see a confidence score and the last-verified date on every field, so your reps know what they can trust before they dial or send.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {[
              [Mail, "Triple-verified emails", "Syntax, domain and mailbox checks"],
              [Phone, "Direct dials", "Checked against carrier data"],
              [Clock, "Refreshed every 30 days", "Re-verified before each export"],
              [UserRoundX, "Bounce-back credits", "Hard bounces credited back"],
            ].map(([I, t, d]) => {
              const C = I as typeof Mail;
              return (
                <div key={t as string} className="rounded-2xl bg-white p-5 ring-1 ring-line">
                  <C className="h-5 w-5 text-brand" />
                  <p className="mt-3 text-sm font-semibold text-ink">{t as string}</p>
                  <p className="mt-1 text-xs text-muted">{d as string}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-[2rem] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(74,44,245,0.35)] ring-1 ring-line sm:p-8">
            <div className="flex items-center gap-4 border-b border-line pb-5">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#16a34a] font-bold text-white">RM</span>
              <div className="flex-1">
                <p className="font-semibold text-ink">Rachel Moreno</p>
                <p className="text-sm text-muted">Head of Sales · Zestly · Austin, TX</p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <BadgeCheck className="h-3.5 w-3.5" /> Verified
              </span>
            </div>
            <div className="divide-y divide-line">
              {fields.map(([k, v, s], i) => (
                <div key={k} className="grid grid-cols-[110px_1fr_auto] items-center gap-3 py-3.5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted">{k}</span>
                  <span className="truncate text-sm text-ink">{v}</span>
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-16 overflow-hidden rounded-full bg-mist">
                      <motion.span
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.08 }}
                        className={`block h-full rounded-full ${s > 94 ? "bg-emerald-500" : "bg-amber-400"}`}
                      />
                    </span>
                    <span className="w-8 text-right text-xs font-semibold text-ink">{s}%</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted">
              <Clock className="h-3.5 w-3.5" /> Last verified 6 days ago · Source: public professional profiles, company websites, partner data
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrustBand() {
  const items = [
    [ShieldCheck, "GDPR-aligned", "Lawful-basis assessment and data minimisation on every EU record."],
    [Scale, "CCPA & CAN-SPAM", "Opt-outs honoured and suppression lists applied before export."],
    [FileLock2, "DPA on request", "Standard data processing agreement for every customer."],
    [Workflow, "Removal in 72 hours", "Anyone can ask to be removed; we process it within 72 hours."],
  ] as const;
  return (
    <section className="border-y border-line bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1fr_3fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Privacy & compliance</p>
          <p className="font-display mt-2 text-2xl font-extrabold text-ink">Data you can use without legal headaches.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([I, t, d]) => (
            <div key={t} className="rounded-2xl bg-mist p-5">
              <I className="h-5 w-5 text-brand" />
              <p className="mt-3 text-sm font-semibold text-ink">{t}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Integrations                                                        */
/* ------------------------------------------------------------------ */
// Delivery targets (CSV import or native sync). Confirm which are native before launch.
const INTEGRATIONS = [
  ["Salesforce", "#00a1e0"], ["HubSpot", "#ff7a59"], ["Pipedrive", "#1a1a1a"], ["Zoho CRM", "#e42527"],
  ["Outreach", "#5951ff"], ["Salesloft", "#0f9d58"], ["Instantly", "#2563eb"], ["Smartlead", "#7c3aed"],
  ["lemlist", "#ffb800"], ["Zapier", "#ff4f00"], ["Make", "#6d00cc"], ["Google Sheets", "#0f9d58"],
  ["Slack", "#4a154b"], ["Clay", "#111827"], ["n8n", "#ea4b71"], ["REST API", "#4a2cf5"],
] as const;

export function Integrations() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <Reveal>
          <Eyebrow>Integrations</Eyebrow>
          <h2 className="font-display mt-5 text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-[1.05] text-ink">
            Lands where your team already works.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Push verified contacts into your CRM, sequencer or spreadsheet, or pull them through our API. Field mapping and de-duplication are handled for you.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink">
            {["Owner-aware CRM sync with de-duplication", "Custom field mapping on request", "Webhooks for new in-market accounts"].map((x) => (
              <li key={x} className="flex items-center gap-3"><Zap className="h-4 w-4 text-brand" />{x}</li>
            ))}
          </ul>
        </Reveal>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {INTEGRATIONS.map(([n, c], i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="group flex flex-col items-center gap-2.5 rounded-2xl bg-white p-4 ring-1 ring-line transition hover:-translate-y-1 hover:ring-brand/30"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl text-sm font-extrabold text-white" style={{ background: c }}>
                {n.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
              </span>
              <span className="text-center text-xs font-semibold text-ink">{n}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Free tools + academy teaser                                         */
/* ------------------------------------------------------------------ */
export function FreeToolsTeaser() {
  return (
    <section className="noise relative overflow-hidden bg-ink py-28 text-white">
      <div className="bg-grid-dark mask-radial pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-brand/40 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <Eyebrow dark>Free tools</Eyebrow>
            <h2 className="font-display mt-5 max-w-2xl text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-[1.05]">
              Free tools for better cold email.
            </h2>
            <p className="mt-4 max-w-xl text-white/60">No sign-up needed. Check your setup, find the right address and plan your sending volume.</p>
          </Reveal>
          <Link href="/tools" className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-brand-soft">
            All free tools <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FREE_TOOLS.map((t) => (
            <Link key={t.slug} href={t.href} className="group rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/[0.07] hover:ring-brand-3/40">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/30 text-brand-3"><Icon name={t.icon} className="h-5 w-5" /></span>
                {t.tag && <span className="rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink">{t.tag}</span>}
              </div>
              <p className="mt-5 font-semibold">{t.name}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{t.blurb}</p>
              <p className="mt-5 flex items-center gap-1 text-sm font-semibold text-brand-3">Open tool <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></p>
            </Link>
          ))}
          <Link href="/academy" className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-violet p-6 transition hover:-translate-y-1">
            <Trophy className="absolute -bottom-4 -right-4 h-32 w-32 text-white/10" />
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/20"><Trophy className="h-5 w-5" /></span>
            <p className="mt-5 font-semibold">Datarivo Academy</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/75">Take a 10-question cold email challenge and earn a free, shareable certificate.</p>
            <p className="mt-5 flex items-center gap-1 text-sm font-semibold">Start the challenge <ArrowUpRight className="h-4 w-4" /></p>
          </Link>
        </div>
      </div>
    </section>
  );
}
