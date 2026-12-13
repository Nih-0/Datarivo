"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calculator, Info, TriangleAlert } from "lucide-react";
import { MAILBOX_PRODUCTS, ADDON_PRICES, volumeDiscount, type ProviderId } from "@/components/mailboxes/MailboxStore";

/* ------------------------------------------------------------------ */
/* Assumptions — single source of truth, also rendered in "How we calculate" */
/* ------------------------------------------------------------------ */

export type MailboxAgeId = "0-14d" | "15-30d" | "31-60d" | "61-90d" | "3-6m" | "6m+";
export type DomainAgeId = "new" | "1-6m" | "6m+";

export const CALC_ASSUMPTIONS = {
  /** Conservative industry rules of thumb for steady-state cold sends per mailbox per day. */
  dailyCap: { google: 30, microsoft: 25, smtp: 40 } as Record<ProviderId, number>,
  /** Mailbox age options; `startDay` is the age (in days) we assume for the bucket today. */
  mailboxAges: [
    { id: "0-14d", label: "Brand new (0–14 days)", startDay: 0, multiplier: 0 },
    { id: "15-30d", label: "15–30 days", startDay: 15, multiplier: 0.35 },
    { id: "31-60d", label: "31–60 days", startDay: 31, multiplier: 0.6 },
    { id: "61-90d", label: "61–90 days", startDay: 61, multiplier: 0.85 },
    { id: "3-6m", label: "3–6 months", startDay: 91, multiplier: 1 },
    { id: "6m+", label: "6+ months, warmed", startDay: 181, multiplier: 1 },
  ] as { id: MailboxAgeId; label: string; startDay: number; multiplier: number }[],
  domainAges: [
    { id: "new", label: "New (< 30 days)", startDay: 0 },
    { id: "1-6m", label: "1–6 months", startDay: 30 },
    { id: "6m+", label: "6+ months", startDay: 180 },
  ] as { id: DomainAgeId; label: string; startDay: number }[],
  /** Multiplier applied to cold volume while the sending domain is younger than `newDomainDays`. */
  newDomainPenalty: 0.8,
  newDomainDays: 30,
  maxMailboxesPerDomain: 3,
  /** Hard ceiling for cold + warm-up emails per mailbox per day. */
  maxTotalPerMailbox: 50,
  /** Warm-up emails per mailbox per day: first week, second week, then ongoing maintenance. */
  warmup: { week1: 15, week2: 30, maintenance: 10 },
  /** Without a warm-up tool running, only this share of the mailbox's age counts towards reputation. */
  noWarmupAgeCredit: 0.5,
  minTarget: 50,
  maxTarget: 20000,
};

const A = CALC_ASSUMPTIONS;

function ageMultiplier(day: number) {
  let m = 0;
  for (const t of A.mailboxAges) if (day >= t.startDay) m = t.multiplier;
  return m;
}

function warmupPerMailbox(day: number) {
  if (day < 7) return A.warmup.week1;
  if (day < 15) return A.warmup.week2;
  return A.warmup.maintenance;
}

const PROVIDERS: { id: ProviderId; label: string }[] = [
  { id: "google", label: "Google Workspace" },
  { id: "microsoft", label: "Microsoft 365" },
  { id: "smtp", label: "Custom SMTP / private server" },
];

const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const num = (n: number) => n.toLocaleString("en-US");

function Seg<T extends string>({ value, onChange, options, name }: { value: T; onChange: (v: T) => void; options: { id: T; label: string }[]; name: string }) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={`rounded-xl px-4 py-2.5 text-sm font-semibold ring-1 transition ${value === o.id ? "bg-brand-soft text-brand ring-brand" : "bg-white text-ink ring-line hover:ring-brand/40"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Step({ n, title, children, last = false }: { n: number; title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className="relative flex gap-5">
      {!last && <span className="absolute left-[17px] top-10 h-[calc(100%-2.5rem)] w-px bg-line" />}
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white">{n}</span>
      <div className={`min-w-0 flex-1 ${last ? "" : "pb-9"}`}>
        <p className="pt-1.5 font-semibold text-ink">{title}</p>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

export function MailboxCalculator() {
  const [target, setTarget] = useState(1000);
  const [fresh, setFresh] = useState<"new" | "existing">("new");
  const [age, setAge] = useState<MailboxAgeId>("31-60d");
  const [provider, setProvider] = useState<ProviderId>("google");
  const [domainAge, setDomainAge] = useState<DomainAgeId>("new");
  const [warmupOn, setWarmupOn] = useState<"yes" | "no">("no");
  const [view, setView] = useState<"total" | "mailbox">("total");

  const r = useMemo(() => {
    const t = Math.min(A.maxTarget, Math.max(A.minTarget, target || 0));
    const cap = A.dailyCap[provider];
    const ageTier = A.mailboxAges.find((x) => x.id === age)!;
    const rawAge = fresh === "new" ? 0 : ageTier.startDay;
    const startAge = warmupOn === "no" && !(fresh === "existing" && age === "6m+") ? Math.floor(rawAge * A.noWarmupAgeCredit) : rawAge;
    const startDomain = A.domainAges.find((x) => x.id === domainAge)!.startDay;

    const mailboxes = Math.ceil(t / cap);
    const domains = Math.ceil(mailboxes / A.maxMailboxesPerDomain);

    const at = (d: number) => {
      const mult = ageMultiplier(startAge + d) * (startDomain + d < A.newDomainDays ? A.newDomainPenalty : 1);
      const cold = Math.floor(cap * mult);
      const warm = Math.min(warmupPerMailbox(startAge + d), A.maxTotalPerMailbox - cold);
      return { mult, cold, warm };
    };

    let fullDay = 0;
    while (fullDay < 400 && at(fullDay).mult < 1) fullDay++;

    const weeks: { week: number; day: number; coldPer: number; warmPer: number; coldTotal: number; warmTotal: number; pct: number }[] = [];
    for (let w = 1; w <= 26; w++) {
      const day = (w - 1) * 7;
      const s = at(day);
      const coldTotal = Math.min(t, s.cold * mailboxes);
      weeks.push({ week: w, day, coldPer: s.cold, warmPer: s.warm, coldTotal, warmTotal: s.warm * mailboxes, pct: coldTotal / t });
      if (day >= fullDay) break;
    }

    const today = at(0);
    const discount = volumeDiscount(mailboxes);
    const monthly = mailboxes * MAILBOX_PRODUCTS[provider].price * (1 - discount);
    const domainYear = domains * ADDON_PRICES.domain;

    const warnings: string[] = [];
    if (provider === "microsoft" && (startAge < 31 || startDomain < A.newDomainDays))
      warnings.push("Microsoft 365 throttles new tenants. Expect outbound limits and occasional temporary blocks during the first weeks — ramp slowly and keep each mailbox under 25 cold sends a day.");
    if (today.cold === 0) warnings.push("These mailboxes should send warm-up emails only today. Sending cold email from mailboxes younger than 15 days is the fastest way to burn a domain.");
    if (startDomain < A.newDomainDays) warnings.push(`New domain: we apply a ${A.newDomainPenalty}× multiplier until it is ${A.newDomainDays} days old. Point it at your website and publish SPF, DKIM and DMARC before sending.`);
    if (warmupOn === "no") warnings.push("No warm-up running: start one now and keep a light maintenance warm-up on permanently, even after you reach full volume.");
    warnings.push(`Don't exceed ${A.maxTotalPerMailbox}/day per mailbox (cold + warm-up combined). Add mailboxes instead of pushing volume.`);
    if (t >= 5000) warnings.push("At this volume, spread sending across providers and several sequencer workspaces so one issue can't pause your whole program.");

    return { t, cap, mailboxes, domains, today, fullDay, weeks, discount, monthly, domainYear, warnings, startAge };
  }, [target, fresh, age, provider, domainAge, warmupOn]);

  const chartMax = Math.max(1, ...r.weeks.map((w) => (view === "total" ? w.coldTotal + w.warmTotal : w.coldPer + w.warmPer)));
  const ctaHref = `/mailboxes?provider=${provider}&qty=${r.mailboxes}`;

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
        {/* inputs */}
        <div className="rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-9">
          <div className="mb-8 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand"><Calculator className="h-5 w-5" /></span>
            <p className="font-display text-xl font-bold text-ink">Your sending plan</p>
          </div>

          <Step n={1} title="Target cold emails per day">
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={A.minTarget}
                max={A.maxTarget}
                step={50}
                value={target}
                aria-label="Target cold emails per day"
                onChange={(e) => setTarget(Math.min(A.maxTarget, Math.max(0, Number(e.target.value) || 0)))}
                onBlur={() => setTarget((v) => Math.max(A.minTarget, v))}
                className="h-12 w-32 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
              />
              <span className="text-sm text-muted">emails / day</span>
            </div>
            <input
              type="range"
              min={A.minTarget}
              max={A.maxTarget}
              step={50}
              value={r.t}
              aria-label="Target cold emails per day slider"
              onChange={(e) => setTarget(Number(e.target.value))}
              className="mt-4 w-full accent-[#4a2cf5]"
            />
            <div className="mt-1 flex justify-between text-xs text-muted"><span>{num(A.minTarget)}</span><span>{num(A.maxTarget)}</span></div>
          </Step>

          <Step n={2} title="Are the mailboxes new or already existing?">
            <Seg name="Mailbox status" value={fresh} onChange={setFresh} options={[{ id: "new", label: "New mailboxes" }, { id: "existing", label: "Already existing" }]} />
            <AnimatePresence initial={false}>
              {fresh === "existing" && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="mb-3 mt-5 text-sm text-muted">Mailbox age</p>
                  <Seg name="Mailbox age" value={age} onChange={setAge} options={A.mailboxAges.map((a) => ({ id: a.id, label: a.label }))} />
                </motion.div>
              )}
            </AnimatePresence>
          </Step>

          <Step n={3} title="Provider">
            <Seg name="Provider" value={provider} onChange={setProvider} options={PROVIDERS} />
          </Step>

          <Step n={4} title="Domain age & warm-up" last>
            <p className="mb-3 text-sm text-muted">Sending domain age</p>
            <Seg name="Domain age" value={domainAge} onChange={setDomainAge} options={A.domainAges.map((d) => ({ id: d.id, label: d.label }))} />
            <p className="mb-3 mt-5 text-sm text-muted">Is a warm-up tool already running?</p>
            <Seg name="Warm-up running" value={warmupOn} onChange={setWarmupOn} options={[{ id: "yes", label: "Yes" }, { id: "no", label: "No" }]} />
          </Step>
        </div>

        {/* results */}
        <div className="space-y-5 lg:sticky lg:top-28">
          <div className="rounded-[2rem] bg-ink p-7 text-white shadow-[0_40px_100px_-40px_rgba(74,44,245,0.7)] sm:p-9">
            <p className="text-sm text-white/60">To send {num(r.t)} cold emails a day on {MAILBOX_PRODUCTS[provider].short}</p>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3">
              {[
                { l: "Mailboxes needed", v: num(r.mailboxes) },
                { l: "Domains needed", v: num(r.domains), s: `max ${A.maxMailboxesPerDomain} per domain` },
                { l: "Cold sends / mailbox today", v: num(r.today.cold), s: `of ${r.cap} at full capacity` },
                { l: "Days to full capacity", v: r.fullDay === 0 ? "Ready" : num(r.fullDay), s: r.fullDay === 0 ? "send at full volume" : `≈ ${Math.ceil(r.fullDay / 7)} weeks` },
                { l: "Est. monthly infra cost", v: usd(r.monthly), s: r.discount ? `incl. ${Math.round(r.discount * 100)}% volume discount` : `${usd(MAILBOX_PRODUCTS[provider].price)} / mailbox` },
                { l: "Domains / year", v: usd(r.domainYear), s: `${usd(ADDON_PRICES.domain)} per domain` },
              ].map((k) => (
                <div key={k.l}>
                  <p className="text-xs uppercase tracking-wider text-white/50">{k.l}</p>
                  <AnimatePresence mode="popLayout">
                    <motion.p key={k.v} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="font-display mt-1 text-3xl font-extrabold tabular-nums">
                      {k.v}
                    </motion.p>
                  </AnimatePresence>
                  {k.s && <p className="mt-0.5 text-xs text-white/45">{k.s}</p>}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <Link href={ctaHref} className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-2">
                Get these mailboxes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="text-xs text-white/55">Pre-warmed mailboxes skip the ramp and are ready to send in 21 days.</p>
            </div>
          </div>

          {/* chart */}
          <div className="rounded-3xl bg-white p-7 ring-1 ring-line">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold text-ink">Ramp-up by week</p>
              <div className="flex gap-1 rounded-full bg-mist p-1 ring-1 ring-line">
                {(
                  [
                    ["total", "Total / day"],
                    ["mailbox", "Per mailbox / day"],
                  ] as const
                ).map(([v, l]) => (
                  <button key={v} type="button" onClick={() => setView(v)} className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold ${view === v ? "text-white" : "text-ink/70"}`}>
                    {view === v && <motion.span layoutId="calc-view" className="absolute inset-0 rounded-full bg-ink" />}
                    <span className="relative">{l}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 flex gap-4 text-xs text-muted">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-brand" /> Cold emails</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-brand-3/50" /> Warm-up emails</span>
            </div>
            <div className="mt-5 flex h-56 items-end gap-1.5 border-b border-line" role="img" aria-label="Stacked bar chart of cold and warm-up emails per day for each week">
              {r.weeks.map((w) => {
                const cold = view === "total" ? w.coldTotal : w.coldPer;
                const warm = view === "total" ? w.warmTotal : w.warmPer;
                return (
                  <div key={w.week} className="group relative flex h-full min-w-0 flex-1 flex-col justify-end">
                    <motion.div initial={false} animate={{ height: `${(warm / chartMax) * 100}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="w-full rounded-t-md bg-brand-3/50" />
                    <motion.div initial={false} animate={{ height: `${(cold / chartMax) * 100}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="w-full bg-brand" />
                    <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-[11px] text-white group-hover:block">
                      Wk {w.week}: {num(cold)} cold · {num(warm)} warm-up
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex gap-1.5">
              {r.weeks.map((w) => (
                <span key={w.week} className="min-w-0 flex-1 truncate text-center text-[10px] text-muted">W{w.week}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* table + warnings */}
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-x-auto rounded-3xl bg-white ring-1 ring-line">
          <table className="w-full min-w-[34rem] text-sm">
            <thead>
              <tr className="border-b border-line bg-mist text-left text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5" scope="col">Week</th>
                <th className="px-5 py-3.5 text-right" scope="col">Cold / mailbox</th>
                <th className="px-5 py-3.5 text-right" scope="col">Warm-up / mailbox</th>
                <th className="px-5 py-3.5 text-right" scope="col">Cold / day (total)</th>
                <th className="px-5 py-3.5 text-right" scope="col">% of target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {r.weeks.map((w) => (
                <tr key={w.week} className={w.pct >= 1 ? "bg-brand-soft/50" : ""}>
                  <td className="px-5 py-3 font-medium text-ink">
                    Week {w.week}
                    <span className="ml-2 text-xs text-muted">{w.day === 0 ? "today" : `day ${w.day}`}</span>
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums text-ink">{num(w.coldPer)}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-muted">{num(w.warmPer)}</td>
                  <td className="px-5 py-3 text-right font-semibold tabular-nums text-ink">{num(w.coldTotal)}</td>
                  <td className="px-5 py-3 text-right tabular-nums">
                    <span className={w.pct >= 1 ? "font-semibold text-brand" : "text-muted"}>{Math.round(w.pct * 100)}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3">
          {r.warnings.map((w) => (
            <div key={w} className="flex gap-3 rounded-2xl bg-[#fff8eb] p-4 text-sm leading-relaxed text-[#7a4a06] ring-1 ring-[#f6d79c]">
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{w}</p>
            </div>
          ))}
        </div>
      </div>

      {/* assumptions */}
      <div id="how-we-calculate" className="mt-8 rounded-3xl bg-mist p-7 ring-1 ring-line sm:p-9">
        <div className="flex items-center gap-3">
          <Info className="h-5 w-5 text-brand" />
          <h2 className="font-display text-2xl font-bold text-ink">How we calculate</h2>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
          These are conservative industry rules of thumb for cold outreach, not hard provider limits. Real capacity depends on list quality, copy, engagement and
          bounce rates — treat the output as a safe starting plan.
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
            <p className="text-sm font-semibold text-ink">Steady-state cold sends / mailbox / day</p>
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              {PROVIDERS.map((p) => (
                <li key={p.id} className="flex justify-between gap-3"><span>{p.label}</span><span className="font-semibold text-ink">{A.dailyCap[p.id]}</span></li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
            <p className="text-sm font-semibold text-ink">Mailbox age multiplier</p>
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              {A.mailboxAges.map((a) => (
                <li key={a.id} className="flex justify-between gap-3">
                  <span>{a.label}</span>
                  <span className="font-semibold text-ink">{a.multiplier === 0 ? "0 (warm-up only)" : `${a.multiplier}×`}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
            <p className="text-sm font-semibold text-ink">Other rules</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-muted">
              <li>New domain penalty: {A.newDomainPenalty}× until {A.newDomainDays} days old.</li>
              <li>Max {A.maxMailboxesPerDomain} mailboxes per domain.</li>
              <li>Never more than {A.maxTotalPerMailbox} emails / mailbox / day, cold + warm-up.</li>
              <li>Warm-up volume: {A.warmup.week1}/day in week 1, {A.warmup.week2}/day in week 2, then {A.warmup.maintenance}/day maintenance.</li>
              <li>No warm-up running: only {Math.round(A.noWarmupAgeCredit * 100)}% of mailbox age is credited (except 6+ month warmed mailboxes).</li>
              <li>Cost uses our store prices per mailbox, with volume discounts at 25+ and 100+ mailboxes.</li>
            </ul>
          </div>
        </div>
        <p className="mt-5 text-xs text-muted">
          Mailboxes needed = ⌈target ÷ provider cap⌉. Cold sends per mailbox = ⌊cap × age multiplier × domain multiplier⌋. Days to full capacity is the first day both multipliers reach 1.
        </p>
      </div>
    </section>
  );
}
