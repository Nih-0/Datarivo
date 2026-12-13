"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Check, ShieldCheck, RefreshCw, Users, Search, SlidersHorizontal, Sparkles, Send,
  BadgeCheck, FileSpreadsheet, Code2, X as XIcon, Minus,
} from "lucide-react";
import { STATS, SOLUTIONS, INDUSTRIES, TESTIMONIALS } from "@/lib/site";
import { BRANDS, brand } from "@/lib/brands";
import { BrandLogo } from "../ui/BrandLogo";
import { Icon } from "../ui/Icon";
import { Button, Eyebrow } from "../ui/Button";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ------------------------------------------------------------------ */
export function LogoMarquee() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section className="border-y border-line bg-white py-10">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
        Trusted by growing B2B teams across 14 industries
      </p>
      <div className="mask-fade-x mt-7 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-14 [--marquee-duration:50s] hover:[animation-play-state:paused]">
          {row.map((b, i) => (
            <span key={i} className="group/logo relative text-ink/40 transition-colors duration-300 hover:text-ink" title={b.industry}>
              <BrandLogo b={b} mono size={24} className="transition-opacity group-hover/logo:opacity-0" />
              <BrandLogo b={b} size={24} className="absolute inset-0 opacity-0 transition-opacity group-hover/logo:opacity-100" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function StatsSection() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const end = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toString()),
        });
      });
      gsap.from(".stat-card", {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.fromTo(
        ".stats-heading .word",
        { opacity: 0.12 },
        { opacity: 1, stagger: 0.1, scrollTrigger: { trigger: ".stats-heading", start: "top 80%", end: "bottom 45%", scrub: true } },
      );
    },
    { scope: root },
  );

  const heading = "Built for teams that can't afford bad data.";
  return (
    <section ref={root} className="noise relative overflow-hidden bg-ink py-28 text-white">
      <div className="bg-grid-dark mask-radial pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-brand/40 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Eyebrow dark>The data behind your pipeline</Eyebrow>
        <h2 className="stats-heading font-display mt-6 max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
          {heading.split(" ").map((w, i) => (
            <span key={i} className="word mr-[0.25em] inline-block">
              {w}
            </span>
          ))}
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-white/60">
          Comprehensive. Accurate. Always up to date. Every record is checked, scored and refreshed — before it ever touches your CRM.
        </p>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="stat-card border-gradient glass-dark rounded-3xl p-7">
              <p className="font-display text-6xl font-extrabold tracking-tight">
                <span className="stat-num" data-value={s.value}>
                  0
                </span>
                <span className="text-gradient">{s.suffix}</span>
              </p>
              <p className="mt-3 font-semibold">{s.label}</p>
              <p className="mt-1 text-sm text-lime">{s.delta}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { i: ShieldCheck, t: "Secure & compliant", d: "GDPR & CCPA-aware sourcing, suppression lists and enterprise-grade security." },
            { i: RefreshCw, t: "Always fresh", d: "Continuous re-verification fights the ~30% annual decay of B2B contact data." },
            { i: Users, t: "Humans in the loop", d: "Data researchers hand-check custom lists so edge cases never reach your reps." },
          ].map(({ i: I, t, d }) => (
            <div key={t} className="stat-card flex gap-4 rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand/30 text-brand-3">
                <I className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/55">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
const STEPS = [
  { n: "01", t: "Discover", d: "Search millions of companies and decision-makers by the signals that matter to you.", icon: Search },
  { n: "02", t: "Filter", d: "Narrow down by industry, size, revenue, tech stack, location, seniority and intent.", icon: SlidersHorizontal },
  { n: "03", t: "Enrich", d: "Append verified emails, direct dials, firmographics and 60+ attributes to every record.", icon: Sparkles },
  { n: "04", t: "Activate", d: "Export or sync straight into Salesforce, HubSpot, Outreach — or pull it via API.", icon: Send },
];

function StepVisual({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="space-y-2">
        {[
          ["A", "Acme Inc.", "SaaS · New York"],
          ["N", "NovaTech", "Fintech · San Francisco"],
          ["P", "PixelSoft", "Software · Austin"],
          ["C", "Crestwave", "IT Services · Boston"],
        ].map(([a, n, m]) => (
          <div key={n} className="flex items-center gap-3 rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-xs font-bold">{a}</span>
            <div>
              <p className="text-sm font-semibold">{n}</p>
              <p className="text-xs text-white/50">{m}</p>
            </div>
          </div>
        ))}
      </div>
    );
  if (i === 1)
    return (
      <div className="flex flex-wrap gap-2">
        {["SaaS", "United States", "50 – 500", "$10M – $100M", "HubSpot", "VP Sales", "Series B+", "Hiring SDRs"].map((f, k) => (
          <span key={f} className={`rounded-full px-3 py-1.5 text-sm font-medium ring-1 ${k % 3 === 0 ? "bg-brand text-white ring-brand" : "bg-white/5 ring-white/15"}`}>
            {f}
          </span>
        ))}
      </div>
    );
  if (i === 2)
    return (
      <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
        <p className="font-semibold">John Carter</p>
        <p className="text-xs text-white/50">VP of Sales · Acme Inc.</p>
        <div className="mt-3 space-y-1.5 text-sm">
          {["john@acme.com", "+1 415 555 0189", "New York, USA", "linkedin.com/in/johncarter", "Tech: HubSpot, Gong"].map((x) => (
            <p key={x} className="flex items-center justify-between">
              <span className="text-white/80">{x}</span>
              <BadgeCheck className="h-4 w-4 text-lime" />
            </p>
          ))}
        </div>
      </div>
    );
  return (
    <div className="space-y-2">
      {[
        [FileSpreadsheet, "Export to CSV"],
        [ArrowUpRight, "Sync to Salesforce"],
        [ArrowUpRight, "Sync to HubSpot"],
        [Code2, "Use via API"],
      ].map(([I, t]) => {
        const C = I as typeof Code2;
        return (
          <div key={t as string} className="flex items-center justify-between rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
            <span className="flex items-center gap-2 text-sm font-medium">
              <C className="h-4 w-4 text-brand-3" />
              {t as string}
            </span>
            <span className="text-white/40">›</span>
          </div>
        );
      })}
    </div>
  );
}

export function ProcessPinned() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const el = track.current!;
        const dist = () => el.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.to(".process-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true },
        });
        return () => tween.kill();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-ink-2 py-24 text-white lg:flex lg:h-screen lg:items-center lg:py-0">
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-violet/30 blur-[120px]" />
      <div ref={track} className="relative flex flex-col gap-6 px-5 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:pl-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))] lg:pr-20">
        <div className="flex max-w-md shrink-0 flex-col justify-center lg:w-[30rem]">
          <Eyebrow dark>From data to pipeline</Eyebrow>
          <h2 className="font-display mt-6 text-[clamp(2.2rem,4.5vw,3.8rem)] font-extrabold leading-[1.02]">
            Raw data today.
            <br />
            <span className="text-gradient">Revenue tomorrow.</span>
          </h2>
          <p className="mt-5 text-white/60">
            Find the right companies, identify the right people, enrich their profiles and move qualified leads into your workflow — all in one place.
          </p>
          <div className="mt-8 hidden h-1 w-48 overflow-hidden rounded-full bg-white/10 lg:block">
            <div className="process-progress h-full origin-left scale-x-0 bg-gradient-to-r from-brand to-cyan" />
          </div>
        </div>
        {STEPS.map((s, i) => (
          <div
            key={s.n}
            className="border-gradient flex shrink-0 flex-col rounded-[2rem] bg-white/[0.035] p-8 lg:h-[34rem] lg:w-[26rem]"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-6xl font-extrabold text-white/10">{s.n}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-violet shadow-lg shadow-brand/40">
                <s.icon className="h-5 w-5" />
              </span>
            </div>
            <h3 className="font-display mt-4 text-3xl font-bold">{s.t}</h3>
            <p className="mt-2 text-white/60">{s.d}</p>
            <div className="mt-auto pt-8">
              <StepVisual i={i} />
            </div>
          </div>
        ))}
        <div className="flex shrink-0 flex-col justify-center gap-3 rounded-[2rem] bg-gradient-to-br from-brand to-violet p-8 lg:h-[34rem] lg:w-[22rem]">
          {[
            ["12,842", "Companies found"],
            ["9,421", "Verified contacts"],
            ["6,312", "Enriched leads"],
            ["4,120", "Ready for outreach"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
              <p className="font-display text-3xl font-extrabold">{v}</p>
              <p className="text-sm text-white/80">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function SolutionsBento() {
  const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-6"];
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <Eyebrow>What we do</Eyebrow>
            <h2 className="font-display mt-5 max-w-2xl text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.03] text-ink">
              Everything your GTM team needs to <span className="text-gradient">find, reach &amp; win</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/solutions" variant="ghost">
              All solutions
            </Button>
          </Reveal>
        </div>
        <Stagger className="mt-14 grid gap-4 lg:grid-cols-6">
          {SOLUTIONS.map((s, i) => (
            <StaggerItem key={s.slug} className={spans[i]}>
              <Link
                href={`/solutions/${s.slug}`}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
                className={`group relative flex h-full min-h-64 flex-col overflow-hidden rounded-[1.75rem] p-8 ring-1 transition-all duration-500 hover:-translate-y-1 ${
                  i === 0 || i === 5 ? "bg-ink text-white ring-white/5" : "bg-mist text-ink ring-line hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(74,44,245,0.45)]"
                }`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(400px circle at var(--mx) var(--my), rgba(124,92,255,0.22), transparent 60%)" }}
                />
                <div className="relative flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-violet text-white shadow-lg shadow-brand/30">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 opacity-40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
                </div>
                <h3 className="font-display relative mt-auto pt-10 text-2xl font-bold">{s.name}</h3>
                <p className={`relative mt-2 max-w-md text-[15px] leading-relaxed ${i === 0 || i === 5 ? "text-white/60" : "text-muted"}`}>{s.blurb}</p>
                {(i === 0 || i === 5) && (
                  <ul className="relative mt-5 flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <li key={p} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/10">
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
const REGIONS = [
  { k: "us", l: "United States", m: 1 },
  { k: "uk", l: "United Kingdom", m: 0.22 },
  { k: "eu", l: "Europe (EU-27)", m: 0.85 },
  { k: "apac", l: "APAC", m: 0.7 },
  { k: "global", l: "Global", m: 2.6 },
];
const SENIORITY = [
  { k: "c", l: "C-Suite", m: 0.12 },
  { k: "vp", l: "VP", m: 0.18 },
  { k: "dir", l: "Director", m: 0.32 },
  { k: "mgr", l: "Manager", m: 0.6 },
];

export function IcpEstimator() {
  const [ind, setInd] = useState(0);
  const [reg, setReg] = useState(0);
  const [sen, setSen] = useState<string[]>(["vp", "dir"]);
  const base = parseFloat(INDUSTRIES[ind].contacts) * 1_000_000;
  const senM = SENIORITY.filter((s) => sen.includes(s.k)).reduce((a, s) => a + s.m, 0);
  const contacts = Math.round(base * REGIONS[reg].m * senM * 0.35);
  const companies = Math.round(parseFloat(INDUSTRIES[ind].companies) * (INDUSTRIES[ind].companies.includes("M") ? 1_000_000 : 1000) * REGIONS[reg].m * 0.4);

  return (
    <section className="relative overflow-hidden bg-mist py-28">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Try it live</Eyebrow>
          <h2 className="font-display mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.03] text-ink">
            See your <span className="text-gradient">addressable market</span> in seconds.
          </h2>
          <p className="mt-5 max-w-lg text-lg text-muted">
            Pick an industry, region and seniority. We&apos;ll estimate how many verified decision-makers Datarivo can put in front of your team.
          </p>
          <ul className="mt-8 space-y-3">
            {["Verified emails & direct dials", "Firmographic + technographic filters", "Delivered in 48 hours or less"].map((x) => (
              <li key={x} className="flex items-center gap-3 font-medium text-ink">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {x}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-[2rem] bg-white p-7 shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Industry</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {INDUSTRIES.map((x, i) => (
                <button
                  key={x.slug}
                  onClick={() => setInd(i)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    i === ind ? "bg-brand text-white shadow-md shadow-brand/30" : "bg-mist text-ink hover:bg-brand-soft"
                  }`}
                >
                  {x.name}
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Region</p>
                <select
                  value={reg}
                  onChange={(e) => setReg(Number(e.target.value))}
                  className="mt-3 w-full rounded-xl bg-mist px-4 py-3 text-sm font-medium text-ink ring-1 ring-line focus:outline-none focus:ring-brand"
                >
                  {REGIONS.map((r, i) => (
                    <option key={r.k} value={i}>
                      {r.l}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Seniority</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SENIORITY.map((s) => {
                    const on = sen.includes(s.k);
                    return (
                      <button
                        key={s.k}
                        onClick={() => setSen((v) => (on ? (v.length > 1 ? v.filter((x) => x !== s.k) : v) : [...v, s.k]))}
                        className={`rounded-lg px-3 py-2 text-sm font-medium ring-1 transition ${
                          on ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-line hover:ring-brand"
                        }`}
                      >
                        {s.l}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl bg-ink p-6 text-white">
              <div>
                <motion.p key={`c${contacts}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl font-extrabold tabular-nums">
                  {contacts.toLocaleString("en-US")}
                </motion.p>
                <p className="text-sm text-white/60">Verified decision-makers</p>
              </div>
              <div>
                <motion.p key={`k${companies}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl font-extrabold tabular-nums text-brand-3">
                  {companies.toLocaleString("en-US")}
                </motion.p>
                <p className="text-sm text-white/60">Matching companies</p>
              </div>
              <p className="col-span-2 text-xs text-white/40">
                Top titles: {INDUSTRIES[ind].titles.join(" · ")}
              </p>
            </div>
            <Button href={`/book-demo?industry=${INDUSTRIES[ind].slug}`} className="mt-6 w-full">
              Get this list
            </Button>
            <p className="mt-3 text-center text-xs text-muted">Illustrative estimate — exact counts are confirmed on your demo.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function IndustriesGrid() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center">
          <Eyebrow>Our industry database</Eyebrow>
          <h2 className="font-display mx-auto mt-5 max-w-3xl text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.03] text-ink">
            Premium B2B data for <span className="text-gradient">every industry</span>.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
            Targeted company and contact lists built for the verticals your sales and marketing teams need to reach.
          </p>
        </Reveal>
        <Stagger className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((x) => (
            <StaggerItem key={x.slug}>
              <Link
                href={`/industries/${x.slug}`}
                className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl bg-white p-5 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:ring-brand/30 hover:shadow-[0_25px_50px_-25px_rgba(74,44,245,0.5)]"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-br from-brand to-violet transition-transform duration-500 ease-out group-hover:scale-y-100" />
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                  <Icon name={x.icon} className="h-5 w-5" />
                </span>
                <span className="relative">
                  <span className="block font-semibold text-ink transition-colors duration-500 group-hover:text-white">{x.name}</span>
                  <span className="block text-xs text-muted transition-colors duration-500 group-hover:text-white/70">
                    {x.companies} companies · {x.contacts} contacts
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
const CMP_ROWS: [string, "yes" | "partial" | "no", "yes" | "partial" | "no"][] = [
  ["Human-verified custom lists", "yes", "no"],
  ["Bounce-back credit guarantee", "yes", "partial"],
  ["Buying-intent signals included", "yes", "partial"],
  ["Analyst-led market research", "yes", "no"],
  ["Flexible monthly plans", "yes", "partial"],
  ["Dedicated data specialist", "yes", "partial"],
];
const Mark = ({ v }: { v: "yes" | "partial" | "no" }) =>
  v === "yes" ? (
    <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white"><Check className="h-4 w-4" /></span>
  ) : v === "partial" ? (
    <span className="grid h-7 w-7 place-items-center rounded-full bg-amber-100 text-amber-600"><Minus className="h-4 w-4" /></span>
  ) : (
    <span className="grid h-7 w-7 place-items-center rounded-full bg-line text-muted"><XIcon className="h-4 w-4" /></span>
  );

export function CompareTeaser() {
  const links = [
    ["Datarivo vs ZoomInfo", "/compare/datarivo-vs-zoominfo"],
    ["Datarivo vs Apollo.io", "/compare/datarivo-vs-apollo"],
    ["Datarivo vs Lusha", "/compare/datarivo-vs-lusha"],
    ["Datarivo vs Cognism", "/compare/datarivo-vs-cognism"],
    ["ZoomInfo alternatives", "/compare/zoominfo-alternatives"],
    ["Apollo vs ZoomInfo", "/compare/apollo-vs-zoominfo"],
  ];
  return (
    <section className="bg-mist py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <Eyebrow>Why switch</Eyebrow>
          <h2 className="font-display mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.03] text-ink">
            A database <span className="text-gradient">plus a team</span>. Not just a login.
          </h2>
          <p className="mt-5 max-w-lg text-lg text-muted">
            Most vendors hand you a search bar and wish you luck. Datarivo combines a verified database with data researchers who build, check and refresh your lists.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {links.map(([l, h]) => (
              <Link key={h} href={h} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink ring-1 ring-line transition hover:bg-brand hover:text-white hover:ring-brand">
                {l}
              </Link>
            ))}
          </div>
          <Button href="/compare" variant="dark" className="mt-8">
            See all comparisons
          </Button>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_100px_-40px_rgba(7,10,31,0.3)] ring-1 ring-black/5">
            <div className="grid grid-cols-[1fr_110px_110px] items-center gap-2 border-b border-line px-6 py-5 text-sm font-semibold">
              <span className="text-muted">Capability</span>
              <span className="flex items-center justify-center gap-1.5 text-brand">
                <Image src="/mark.png" alt="" width={18} height={17} /> Datarivo
              </span>
              <span className="text-center text-muted">Typical DB</span>
            </div>
            {CMP_ROWS.map(([l, a, b]) => (
              <div key={l} className="grid grid-cols-[1fr_110px_110px] items-center gap-2 border-b border-line px-6 py-4 last:border-0">
                <span className="text-[15px] font-medium text-ink">{l}</span>
                <span className="flex justify-center"><Mark v={a} /></span>
                <span className="flex justify-center"><Mark v={b} /></span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Testimonials() {
  const a = TESTIMONIALS.slice(0, 4);
  const b = TESTIMONIALS.slice(4);
  const Card = ({ t }: { t: (typeof TESTIMONIALS)[number] }) => (
    <figure className="flex w-[24rem] shrink-0 flex-col rounded-3xl bg-white p-7 ring-1 ring-line">
      <div className="flex items-center justify-between">
        <BrandLogo b={brand(t.company)} size={22} className="text-ink" />
        <span className="flex gap-0.5 text-amber-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" /></svg>
          ))}
        </span>
      </div>
      <blockquote className="mt-5 text-[15px] leading-relaxed text-ink/80">&ldquo;{t.quote}&rdquo;</blockquote>
      <p className="mt-5 w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">{t.result}</p>
      <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-5">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white"
          style={{ background: brand(t.company).color }}
        >
          {t.name.replace(/^Dr\.\s*/, "").split(" ").map((x) => x[0]).join("").slice(0, 2)}
        </span>
        <span>
          <span className="block text-sm font-semibold text-ink">{t.name}</span>
          <span className="block text-xs text-muted">
            {t.role} · {t.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
  return (
    <section className="overflow-hidden py-28">
      <Reveal className="mx-auto max-w-7xl px-5 text-center">
        <Eyebrow>Testimonials</Eyebrow>
        <h2 className="font-display mx-auto mt-5 max-w-3xl text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.03] text-ink">
          Loved by teams that make <span className="text-gradient">data-driven</span> decisions.
        </h2>
      </Reveal>
      <div className="mask-fade-x mt-14 space-y-5">
        <div className="flex w-max animate-marquee gap-5 [--marquee-duration:60s] hover:[animation-play-state:paused]">
          {[...a, ...a, ...a].map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
        <div className="flex w-max animate-marquee-rev gap-5 [--marquee-duration:70s] hover:[animation-play-state:paused]">
          {[...b, ...b, ...b].map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function FinalCta() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        ".cta-card",
        { scale: 0.88, borderRadius: "4rem" },
        { scale: 1, borderRadius: "2.5rem", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 30%", scrub: true } },
      );
      gsap.to(".cta-mark", { rotate: 360, duration: 40, repeat: -1, ease: "none" });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="px-3 pb-24 sm:px-5">
      <div className="cta-card noise relative mx-auto max-w-7xl overflow-hidden bg-ink px-6 py-24 text-center text-white sm:px-16">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/40 blur-[140px]" />
        <Image src="/mark.png" alt="" width={600} height={570} className="cta-mark pointer-events-none absolute -bottom-40 -right-32 w-[30rem] opacity-20" />
        <Image src="/mark.png" alt="" width={600} height={570} className="cta-mark pointer-events-none absolute -left-40 -top-40 w-[26rem] opacity-10" />
        <div className="relative">
          <Eyebrow dark>Data fuels growth</Eyebrow>
          <h2 className="font-display mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[1]">
            Less searching. <span className="text-gradient">More pipeline.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
            Get a free sample of 50 verified leads matched to your ICP. No credit card, no commitment.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/book-demo" size="lg" variant="light">
              Book a demo
            </Button>
            <Button href="/contact" size="lg" variant="outline-light">
              Talk to sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
