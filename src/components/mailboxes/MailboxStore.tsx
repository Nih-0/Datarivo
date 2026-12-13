"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleCheck, Globe, Mail, Minus, Plus, Server, ShieldCheck, Sparkles, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Catalog — shared with the mailbox calculator (/tools/mailbox-calculator) */
/* ------------------------------------------------------------------ */

export type ProviderId = "google" | "microsoft" | "smtp";

export const MAILBOX_PRODUCTS: Record<ProviderId, { id: ProviderId; name: string; short: string; price: number; blurb: string; features: string[] }> = {
  google: {
    id: "google",
    name: "Google Workspace mailboxes",
    short: "Google Workspace",
    price: 4.5,
    blurb: "Highest inbox placement with Gmail-heavy prospect lists.",
    features: ["Real Google Workspace tenant", "Best placement into Gmail inboxes", "Up to ~30 cold sends / day each"],
  },
  microsoft: {
    id: "microsoft",
    name: "Microsoft 365 mailboxes",
    short: "Microsoft 365",
    price: 3.75,
    blurb: "Strong delivery into Outlook-heavy enterprise accounts.",
    features: ["Dedicated Microsoft 365 tenant", "Best placement into Outlook inboxes", "Up to ~25 cold sends / day each"],
  },
  smtp: {
    id: "smtp",
    name: "Private SMTP mailboxes",
    short: "Private SMTP",
    price: 2.5,
    blurb: "Lowest cost per send on dedicated, isolated IPs.",
    features: ["Dedicated IP pools, no shared reputation", "Lowest cost at high volume", "Up to ~40 cold sends / day each"],
  },
};

export const ADDON_PRICES = {
  prewarm: 3, // per mailbox, one-time
  domain: 12, // per domain, per year
  dns: 0, // SPF / DKIM / DMARC setup
  placement: 19, // per month
};

export const VOLUME_TIERS = [
  { min: 100, discount: 0.2, label: "100+ mailboxes · 20% off" },
  { min: 25, discount: 0.1, label: "25+ mailboxes · 10% off" },
];

export const MAILBOXES_PER_DOMAIN = 3;

export function volumeDiscount(qty: number) {
  return VOLUME_TIERS.find((t) => qty >= t.min)?.discount ?? 0;
}

const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function isProvider(v: string | null): v is ProviderId {
  return v === "google" || v === "microsoft" || v === "smtp";
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30);
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function suggestDomains(brand: string) {
  const b = slugify(brand);
  if (!b) return [];
  return [`try${b}.com`, `get${b}.com`, `${b}hq.com`, `${b}-mail.com`, `join${b}.com`, `use${b}.com`, `${b}team.com`, `meet${b}.com`, `${b}app.io`, `with${b}.com`];
}

const ICONS: Record<ProviderId, typeof Mail> = { google: Mail, microsoft: Globe, smtp: Server };

const inputCls = "h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/10";
const STEPS = ["Configure", "Details", "Review & confirm"];

export function MailboxStore() {
  const params = useSearchParams();
  const initialProvider = isProvider(params.get("provider")) ? (params.get("provider") as ProviderId) : "google";
  const initialQty = Math.min(1000, Math.max(1, Number.parseInt(params.get("qty") ?? "", 10) || 10));

  const [provider, setProvider] = useState<ProviderId>(initialProvider);
  const [qty, setQty] = useState(initialQty);
  const [domainsOverride, setDomainsOverride] = useState<number | null>(null);
  const [addons, setAddons] = useState({ prewarm: true, domain: true, dns: true, placement: false });
  const [brand, setBrand] = useState("acme");
  const [picked, setPicked] = useState<string[]>([]);
  const [senders, setSenders] = useState("Alex Morgan\nJordan Lee");
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState({ name: "", email: "", company: "" });
  const [orderId, setOrderId] = useState<string | null>(null);

  const autoDomains = Math.ceil(qty / MAILBOXES_PER_DOMAIN);
  const domains = domainsOverride ?? autoDomains;
  const suggestions = useMemo(() => suggestDomains(brand), [brand]);
  const senderList = senders
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const product = MAILBOX_PRODUCTS[provider];
  const discount = volumeDiscount(qty);
  const mailboxSubtotal = qty * product.price;
  const discountAmt = mailboxSubtotal * discount;
  const monthly = mailboxSubtotal - discountAmt + (addons.placement ? ADDON_PRICES.placement : 0);
  const oneTime = addons.prewarm ? qty * ADDON_PRICES.prewarm : 0;
  const domainAnnual = addons.domain ? domains * ADDON_PRICES.domain : 0;
  const dueToday = monthly + oneTime + domainAnnual;

  const lines: { label: string; value: string; note?: string; muted?: boolean }[] = [
    { label: `${qty.toLocaleString("en-US")} × ${product.short}`, value: usd(mailboxSubtotal), note: `${usd(product.price)} / mailbox / mo` },
    ...(discount ? [{ label: `Volume discount (${Math.round(discount * 100)}%)`, value: `−${usd(discountAmt)}` }] : []),
    ...(addons.placement ? [{ label: "Inbox placement test", value: usd(ADDON_PRICES.placement), note: "per month" }] : []),
    ...(addons.prewarm ? [{ label: "Pre-warmed 21 days", value: usd(oneTime), note: "one-time" }] : []),
    ...(addons.domain ? [{ label: `${domains.toLocaleString("en-US")} × domain`, value: usd(domainAnnual), note: "per year" }] : []),
    ...(addons.dns ? [{ label: "DNS setup (SPF, DKIM, DMARC)", value: "Free", muted: true }] : []),
  ];

  const detailsValid = details.name.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email) && details.company.trim().length > 1;

  // TODO: replace mock checkout with real provisioning API
  // (create tenant / SMTP accounts, register domains, push DNS records, start warm-up, take payment).
  function submit() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let id = "";
    for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
    setOrderId(`DRV-MBX-${id}`);
  }

  function reset() {
    setOrderId(null);
    setStep(0);
  }

  const togglePick = (d: string) => setPicked((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d]));

  if (orderId) {
    return (
      <section id="configure" className="mx-auto max-w-4xl px-5 pb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-white p-8 text-center ring-1 ring-line sm:p-12">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-white shadow-[0_20px_50px_-15px_rgba(74,44,245,0.8)]">
            <Check className="h-8 w-8" />
          </span>
          <h2 className="font-display mt-6 text-3xl font-extrabold text-ink sm:text-4xl">Order received</h2>
          <p className="mt-3 text-muted">
            Thanks{details.name ? `, ${details.name.split(" ")[0]}` : ""}. We&apos;ve sent a confirmation to <span className="font-semibold text-ink">{details.email}</span>.
          </p>
          <p className="mt-6 inline-flex rounded-full bg-mist px-4 py-2 font-mono text-sm font-semibold text-ink ring-1 ring-line">Order ID: {orderId}</p>
          <p className="mt-3 text-xs text-muted">Demo mode — no payment was taken and nothing was provisioned.</p>

          <ol className="mx-auto mt-10 max-w-md space-y-0 text-left">
            {[
              { t: "Within 2 hours", d: `${domains.toLocaleString("en-US")} domain${domains === 1 ? "" : "s"} registered and DNS configured (SPF, DKIM, DMARC, custom tracking).` },
              { t: "Day 1", d: `${qty.toLocaleString("en-US")} ${product.short} mailboxes created and warm-up begins on our private network.` },
              { t: "Day 7", d: "Placement check and reputation report sent to your inbox." },
              { t: "Day 21", d: "Mailboxes ready to send — credentials delivered as CSV or connected to your sequencer." },
            ].map((s, i, arr) => (
              <li key={s.t} className="relative flex gap-4 pb-7">
                {i < arr.length - 1 && <span className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-line" />}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand">{i + 1}</span>
                <div>
                  <p className="font-semibold text-ink">{s.t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button onClick={reset} className="inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-ink ring-1 ring-line hover:bg-brand-soft/60">
              <ArrowLeft className="h-4 w-4" /> Configure another order
            </button>
            <Link href="/contact" className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white hover:bg-[#3f22e6]">
              Talk to our deliverability team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="configure" className="mx-auto max-w-7xl px-5 pb-24">
      {/* product cards */}
      <div className="grid gap-5 lg:grid-cols-3">
        {(Object.keys(MAILBOX_PRODUCTS) as ProviderId[]).map((id) => {
          const p = MAILBOX_PRODUCTS[id];
          const Icon = ICONS[id];
          const active = provider === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setProvider(id)}
              aria-pressed={active}
              className={`relative flex flex-col rounded-3xl p-7 text-left transition hover:-translate-y-1 ${
                active ? "bg-ink text-white shadow-[0_40px_100px_-30px_rgba(74,44,245,0.7)]" : "bg-white ring-1 ring-line"
              }`}
            >
              {active && (
                <span className="absolute right-6 top-6 grid h-7 w-7 place-items-center rounded-full bg-brand text-white">
                  <Check className="h-4 w-4" />
                </span>
              )}
              <span className={`grid h-12 w-12 place-items-center rounded-2xl ${active ? "bg-white/10 text-brand-3" : "bg-brand-soft text-brand"}`}>
                <Icon className="h-6 w-6" />
              </span>
              <p className="font-display mt-5 text-xl font-bold">{p.name}</p>
              <p className={`mt-2 text-sm ${active ? "text-white/60" : "text-muted"}`}>{p.blurb}</p>
              <p className="mt-6 flex items-end gap-1">
                <span className="font-display text-5xl font-extrabold tracking-tight">${p.price.toFixed(2)}</span>
                <span className={`mb-1.5 text-sm ${active ? "text-white/60" : "text-muted"}`}>/ mailbox / mo</span>
              </p>
              <ul className="mt-6 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <span className={`grid h-5 w-5 place-items-center rounded-full ${active ? "bg-brand" : "bg-brand-soft text-brand"}`}>
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-muted">
        <Sparkles className="h-4 w-4 text-brand" /> Volume pricing:
        {[...VOLUME_TIERS].reverse().map((t) => (
          <span key={t.min} className={`rounded-full px-3 py-1 font-semibold ring-1 ${qty >= t.min && discount === t.discount ? "bg-brand text-white ring-brand" : "bg-white text-ink ring-line"}`}>
            {t.label}
          </span>
        ))}
      </div>

      {/* checkout */}
      <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
          <div className="flex border-b border-line">
            {STEPS.map((l, i) => (
              <div key={l} className={`relative flex-1 px-3 py-4 text-center text-xs font-semibold sm:text-sm ${i <= step ? "text-brand" : "text-muted"}`}>
                <span className={`mr-2 inline-grid h-6 w-6 place-items-center rounded-full text-xs ${i < step ? "bg-brand text-white" : i === step ? "bg-brand-soft text-brand" : "bg-mist"}`}>
                  {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span className="hidden sm:inline">{l}</span>
                {i === step && <motion.span layoutId="mbx-step" className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" />}
              </div>
            ))}
          </div>

          <div className="p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="cfg" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-9">
                  {/* provider */}
                  <div>
                    <p className="text-sm font-semibold text-ink">Provider</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-3">
                      {(Object.keys(MAILBOX_PRODUCTS) as ProviderId[]).map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setProvider(id)}
                          className={`rounded-xl px-4 py-3 text-left text-sm font-semibold ring-1 transition ${provider === id ? "bg-brand-soft text-brand ring-brand" : "bg-white text-ink ring-line hover:ring-brand/40"}`}
                        >
                          {MAILBOX_PRODUCTS[id].short}
                          <span className="block text-xs font-normal text-muted">${MAILBOX_PRODUCTS[id].price.toFixed(2)} / mo</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* quantity + domains */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="mbx-qty" className="text-sm font-semibold text-ink">Mailboxes</label>
                      <div className="mt-3 flex items-center gap-2">
                        <button type="button" aria-label="Fewer mailboxes" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 shrink-0 place-items-center rounded-xl ring-1 ring-line hover:bg-mist">
                          <Minus className="h-4 w-4" />
                        </button>
                        <input
                          id="mbx-qty"
                          type="number"
                          min={1}
                          max={1000}
                          value={qty}
                          onChange={(e) => setQty(Math.min(1000, Math.max(1, Number(e.target.value) || 1)))}
                          className={`${inputCls} text-center font-semibold`}
                        />
                        <button type="button" aria-label="More mailboxes" onClick={() => setQty((q) => Math.min(1000, q + 1))} className="grid h-12 w-12 shrink-0 place-items-center rounded-xl ring-1 ring-line hover:bg-mist">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-2 text-xs text-muted">
                        {discount ? `${Math.round(discount * 100)}% volume discount applied.` : `Order ${(25 - qty).toLocaleString("en-US")} more for 10% off.`}
                      </p>
                    </div>
                    <div>
                      <label htmlFor="mbx-domains" className="text-sm font-semibold text-ink">Domains</label>
                      <div className="mt-3 flex items-center gap-2">
                        <input
                          id="mbx-domains"
                          type="number"
                          min={1}
                          max={1000}
                          value={domains}
                          onChange={(e) => setDomainsOverride(Math.min(1000, Math.max(1, Number(e.target.value) || 1)))}
                          className={`${inputCls} text-center font-semibold`}
                        />
                        <button
                          type="button"
                          onClick={() => setDomainsOverride(null)}
                          className={`h-12 shrink-0 rounded-xl px-4 text-sm font-semibold ring-1 ${domainsOverride === null ? "bg-brand-soft text-brand ring-brand" : "text-ink ring-line hover:bg-mist"}`}
                        >
                          Auto
                        </button>
                      </div>
                      <p className="mt-2 text-xs text-muted">
                        Auto = 1 domain per {MAILBOXES_PER_DOMAIN} mailboxes ({autoDomains.toLocaleString("en-US")}).
                        {Math.ceil(qty / domains) > MAILBOXES_PER_DOMAIN && <span className="font-semibold text-[#b45309]"> {Math.ceil(qty / domains)} mailboxes per domain is above our recommendation.</span>}
                      </p>
                    </div>
                  </div>

                  {/* add-ons */}
                  <div>
                    <p className="text-sm font-semibold text-ink">Add-ons</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {(
                        [
                          ["prewarm", "Pre-warmed 21 days", `+$${ADDON_PRICES.prewarm} / mailbox, one-time`],
                          ["domain", "Domain purchase", `$${ADDON_PRICES.domain} / domain / year`],
                          ["dns", "DNS setup (SPF, DKIM, DMARC)", "Free"],
                          ["placement", "Inbox placement test", `$${ADDON_PRICES.placement} / month`],
                        ] as const
                      ).map(([k, l, p]) => (
                        <label key={k} className={`flex cursor-pointer items-start gap-3 rounded-xl p-4 ring-1 transition ${addons[k] ? "bg-brand-soft/60 ring-brand" : "ring-line hover:ring-brand/40"}`}>
                          <input type="checkbox" checked={addons[k]} onChange={() => setAddons({ ...addons, [k]: !addons[k] })} className="mt-0.5 h-4 w-4 accent-[#4a2cf5]" />
                          <span>
                            <span className="block text-sm font-semibold text-ink">{l}</span>
                            <span className="block text-xs text-muted">{p}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* domain suggestions */}
                  <div>
                    <label htmlFor="mbx-brand" className="text-sm font-semibold text-ink">Brand name for domain suggestions</label>
                    <input id="mbx-brand" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="e.g. acme" className={`${inputCls} mt-3`} />
                    <p className="mt-2 text-xs text-muted">
                      We never send cold email from your main domain. Pick lookalike domains that redirect to your website. Selected {picked.length.toLocaleString("en-US")} of {domains.toLocaleString("en-US")}
                      {picked.length < domains && " — we'll suggest the rest."}
                    </p>
                    {suggestions.length > 0 && (
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {suggestions.map((d) => {
                          const taken = hash(d) % 7 === 0;
                          const on = picked.includes(d);
                          return (
                            <button
                              key={d}
                              type="button"
                              disabled={taken}
                              onClick={() => togglePick(d)}
                              className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm ring-1 transition ${
                                taken ? "cursor-not-allowed bg-mist text-muted ring-line" : on ? "bg-brand-soft text-ink ring-brand" : "bg-white text-ink ring-line hover:ring-brand/40"
                              }`}
                            >
                              <span className={`truncate font-medium ${taken ? "line-through" : ""}`}>{d}</span>
                              {taken ? (
                                <span className="flex shrink-0 items-center gap-1 text-xs"><X className="h-3.5 w-3.5" /> Taken</span>
                              ) : (
                                <span className={`flex shrink-0 items-center gap-1 text-xs font-semibold ${on ? "text-brand" : "text-emerald-600"}`}>
                                  <CircleCheck className="h-3.5 w-3.5" /> {on ? "Selected" : "Available"}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* senders */}
                  <div>
                    <label htmlFor="mbx-senders" className="text-sm font-semibold text-ink">Sender names (one per line)</label>
                    <textarea
                      id="mbx-senders"
                      rows={3}
                      value={senders}
                      onChange={(e) => setSenders(e.target.value)}
                      className="mt-3 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
                    />
                    {senderList.length > 0 && (
                      <p className="mt-2 text-xs text-muted">
                        Preview:{" "}
                        {senderList.slice(0, 3).map((s, i) => (
                          <span key={s + i} className="mr-2 inline-block rounded-md bg-mist px-2 py-0.5 font-mono text-ink">
                            {slugify(s.split(" ")[0]) || "sender"}@{picked[0] ?? suggestions[0] ?? "yourdomain.com"}
                          </span>
                        ))}
                        · {Math.ceil(qty / senderList.length).toLocaleString("en-US")} mailbox{Math.ceil(qty / senderList.length) === 1 ? "" : "es"} per sender
                      </p>
                    )}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div key="det" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink">Your details</h3>
                    <p className="mt-1 text-sm text-muted">We&apos;ll send credentials and the DNS report here.</p>
                  </div>
                  {(
                    [
                      ["name", "Full name", "text", "Jane Cooper"],
                      ["email", "Work email", "email", "jane@company.com"],
                      ["company", "Company", "text", "Company Inc."],
                    ] as const
                  ).map(([k, l, t, ph]) => (
                    <div key={k}>
                      <label htmlFor={`mbx-${k}`} className="text-sm font-semibold text-ink">{l}</label>
                      <input id={`mbx-${k}`} type={t} value={details[k]} placeholder={ph} onChange={(e) => setDetails({ ...details, [k]: e.target.value })} className={`${inputCls} mt-2`} />
                    </div>
                  ))}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="rev" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-ink">Review & confirm</h3>
                  <dl className="divide-y divide-line rounded-2xl ring-1 ring-line">
                    {[
                      ["Provider", product.name],
                      ["Mailboxes", qty.toLocaleString("en-US")],
                      ["Domains", `${domains.toLocaleString("en-US")}${picked.length ? ` (${picked.slice(0, 3).join(", ")}${picked.length > 3 ? ` +${picked.length - 3}` : ""})` : " (we'll suggest)"}`],
                      ["Sender names", senderList.length ? senderList.join(", ") : "We'll suggest"],
                      ["Add-ons", [addons.prewarm && "Pre-warm 21d", addons.domain && "Domains", addons.dns && "DNS setup", addons.placement && "Placement test"].filter(Boolean).join(", ") || "None"],
                      ["Contact", `${details.name} · ${details.email} · ${details.company}`],
                    ].map(([k, v]) => (
                      <div key={k} className="grid gap-1 px-5 py-3.5 text-sm sm:grid-cols-[9rem_1fr]">
                        <dt className="text-muted">{k}</dt>
                        <dd className="break-words font-medium text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="rounded-xl bg-mist px-4 py-3 text-xs text-muted ring-1 ring-line">
                    Demo mode — confirming creates a sample order only. No card is charged and no mailboxes are provisioned.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-9 flex items-center justify-between gap-3 border-t border-line pt-6">
              {step > 0 ? (
                <button type="button" onClick={() => setStep(step - 1)} className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold text-ink ring-1 ring-line hover:bg-mist">
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
              ) : (
                <span />
              )}
              {step < 2 ? (
                <button
                  type="button"
                  disabled={step === 1 && !detailsValid}
                  onClick={() => setStep(step + 1)}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition hover:bg-[#3f22e6] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Continue <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button type="button" onClick={submit} className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition hover:bg-[#3f22e6]">
                  Confirm order · {usd(dueToday)} <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* summary */}
        <aside className="rounded-[2rem] bg-ink p-7 text-white shadow-[0_40px_100px_-40px_rgba(74,44,245,0.7)] lg:sticky lg:top-28">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-xl font-bold">Order summary</p>
            <span className="rounded-full bg-lime/15 px-2.5 py-1 text-[11px] font-semibold text-lime ring-1 ring-lime/30">Demo mode</span>
          </div>
          <ul className="mt-6 space-y-3.5 text-sm">
            {lines.map((l) => (
              <li key={l.label} className="flex items-start justify-between gap-4">
                <span>
                  <span className={l.muted ? "text-white/60" : "text-white/90"}>{l.label}</span>
                  {l.note && <span className="block text-xs text-white/45">{l.note}</span>}
                </span>
                <span className="shrink-0 font-semibold tabular-nums">{l.value}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm">
            <div className="flex justify-between text-white/70"><span>Monthly recurring</span><span className="tabular-nums">{usd(monthly)}</span></div>
            {oneTime > 0 && <div className="flex justify-between text-white/70"><span>One-time</span><span className="tabular-nums">{usd(oneTime)}</span></div>}
            {domainAnnual > 0 && <div className="flex justify-between text-white/70"><span>Domains (annual)</span><span className="tabular-nums">{usd(domainAnnual)}</span></div>}
          </div>
          <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-5">
            <span className="text-sm text-white/70">Due today</span>
            <AnimatePresence mode="popLayout">
              <motion.span key={dueToday.toFixed(2)} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="font-display text-4xl font-extrabold tabular-nums">
                {usd(dueToday)}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="mt-2 text-xs text-white/45">
            Effective {usd(qty ? (mailboxSubtotal - discountAmt) / qty : 0)} per mailbox / month. Cancel any time.
          </p>
          <ul className="mt-6 space-y-2 text-xs text-white/60">
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-3" /> Free replacement if a mailbox is flagged</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-3" /> SPF, DKIM & DMARC configured for you</li>
          </ul>
          {step === 0 && (
            <button type="button" onClick={() => setStep(1)} className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white transition hover:bg-brand-2">
              Continue to details <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </aside>
      </div>
    </section>
  );
}
