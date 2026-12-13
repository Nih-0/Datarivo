"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Star, ShieldCheck, BadgeCheck, Search, Mail, Phone } from "lucide-react";
import { Button, Eyebrow } from "../ui/Button";

gsap.registerPlugin(useGSAP);

const WORDS = ["pipeline", "meetings", "revenue", "growth"];

const ROWS = [
  { n: "Sarah Mitchell", t: "VP of Sales", c: "Acme Inc.", i: "SaaS", s: 96 },
  { n: "David Okafor", t: "Head of RevOps", c: "NovaTech", i: "Fintech", s: 92 },
  { n: "Lena Fischer", t: "CMO", c: "PixelSoft", i: "Software", s: 89 },
  { n: "Marco Ruiz", t: "Dir. Procurement", c: "Crestwave", i: "IT Services", s: 87 },
  { n: "Aisha Khan", t: "COO", c: "Brightline", i: "Healthcare", s: 84 },
];

const CHIPS = [
  { v: "+24.8%", l: "reply rate", x: "2%", y: "-9%" },
  { v: "4.8x", l: "pipeline", x: "40%", y: "-9%" },
  { v: "98%", l: "email accuracy", x: "97%", y: "42%" },
  { v: "+2,120", l: "leads / mo", x: "84%", y: "94%" },
];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient-shine col-start-1 row-start-1 pb-2"
        >
          {WORDS[i]}.
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ProductMock() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { damping: 20, stiffness: 120 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { damping: 20, stiffness: 120 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    const obj = { v: 0 };
    const tw = gsap.to(obj, { v: 12842, duration: 2.4, delay: 0.9, ease: "power3.out", onUpdate: () => setCount(Math.round(obj.v)) });
    return () => {
      tw.kill();
    };
  }, []);

  return (
    <div
      className="relative [perspective:1400px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="hero-mock relative">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_50px_120px_-40px_rgba(74,44,245,0.55)] ring-1 ring-black/5">
          {/* toolbar */}
          <div className="flex items-center gap-2 border-b border-line bg-mist/70 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffd166]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#06d6a0]" />
            <div className="ml-3 flex flex-1 items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs text-muted ring-1 ring-line">
              <Search className="h-3.5 w-3.5" /> VP Sales · SaaS · United States · 50–500 employees
            </div>
          </div>
          <div className="grid grid-cols-[150px_1fr] max-sm:grid-cols-1">
            {/* filters */}
            <div className="space-y-2.5 border-r border-line p-4 text-xs max-sm:hidden">
              {[
                ["Industry", "SaaS"],
                ["Location", "United States"],
                ["Size", "50 – 500"],
                ["Revenue", "$10M – $100M"],
                ["Tech", "HubSpot"],
                ["Intent", "Surging ↑"],
              ].map(([k, v], i) => (
                <div key={k} className="hero-filter">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">{k}</p>
                  <p className={`mt-1 rounded-md px-2 py-1 font-medium ${i === 5 ? "bg-lime/30 text-ink" : "bg-brand-soft text-brand"}`}>{v}</p>
                </div>
              ))}
            </div>
            {/* results */}
            <div className="p-4">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Companies found</p>
                  <p className="font-display text-3xl font-extrabold tabular-nums text-ink">{count.toLocaleString("en-US")}</p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600">
                  <BadgeCheck className="h-3.5 w-3.5" /> 9,421 verified
                </span>
              </div>
              <div className="mt-4 space-y-2">
                {ROWS.map((r) => (
                  <div key={r.n} className="hero-row flex items-center gap-3 rounded-xl p-2 ring-1 ring-line transition hover:bg-brand-soft/50">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-cyan text-[11px] font-bold text-white">
                      {r.n.split(" ").map((x) => x[0]).join("")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-ink">{r.n}</p>
                      <p className="truncate text-[11px] text-muted">
                        {r.t} · {r.c}
                      </p>
                    </div>
                    <div className="hidden gap-1 text-emerald-500 sm:flex">
                      <Mail className="h-3.5 w-3.5" />
                      <Phone className="h-3.5 w-3.5" />
                    </div>
                    <div className="w-14">
                      <div className="h-1.5 overflow-hidden rounded-full bg-line">
                        <div className="hero-bar h-full rounded-full bg-gradient-to-r from-brand to-cyan" style={{ width: `${r.s}%` }} />
                      </div>
                      <p className="mt-0.5 text-right text-[10px] font-semibold text-muted">{r.s} fit</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* floating cards */}
        <div
          className="hero-float absolute -bottom-8 -left-6 hidden rounded-2xl bg-white p-3.5 shadow-[0_25px_60px_-20px_rgba(7,10,31,0.35)] ring-1 ring-black/5 sm:block"
          style={{ transform: "translateZ(60px)" }}
        >
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Synced to</p>
          <div className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#00a1e0] text-[10px] font-bold text-white">SF</span>
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#ff7a59] text-[10px] font-bold text-white">HS</span>
            4,120 leads ready
          </div>
        </div>
        <div
          className="hero-float absolute -right-5 -top-6 hidden rounded-2xl bg-ink p-3.5 text-white shadow-2xl sm:block"
          style={{ transform: "translateZ(80px)" }}
        >
          <p className="flex items-center gap-1.5 text-[11px] text-white/60">
            <ShieldCheck className="h-3.5 w-3.5 text-lime" /> Contact verified
          </p>
          <p className="mt-0.5 text-sm font-semibold">john@acme.com ✓</p>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-line > span", { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from(".hero-sub", { y: 20, opacity: 0, duration: 0.8 }, "-=0.7")
        .from(".hero-cta > *", { y: 20, opacity: 0, stagger: 0.1, duration: 0.7 }, "-=0.6")
        .from(".hero-trust", { opacity: 0, duration: 0.8 }, "-=0.4")
        .from(".hero-mock", { y: 80, opacity: 0, rotateX: 18, duration: 1.4 }, 0.35)
        .from(".hero-filter", { x: -16, opacity: 0, stagger: 0.07, duration: 0.6 }, 0.9)
        .from(".hero-row", { y: 16, opacity: 0, stagger: 0.09, duration: 0.6 }, 1.0)
        .from(".hero-bar", { width: 0, stagger: 0.09, duration: 1, ease: "power2.out" }, 1.2)
        .from(".hero-chip", { scale: 0, opacity: 0, stagger: 0.12, duration: 0.7, ease: "back.out(2)" }, 1.1);

      gsap.utils.toArray<HTMLElement>(".hero-chip").forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 14 : -14, duration: 2.6 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.8 });
      });
      gsap.to(".hero-float", { y: -10, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.6 });
      gsap.to(".hero-swirl", { rotate: 360, duration: 60, repeat: -1, ease: "none" });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
      {/* background */}
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-brand/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[30rem] w-[30rem] rounded-full bg-cyan/20 blur-[120px]" />
      <Image
        src="/mark.png"
        alt=""
        width={900}
        height={860}
        className="hero-swirl pointer-events-none absolute -right-60 -top-40 w-[52rem] opacity-[0.05]"
        priority
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Eyebrow>Now with weekly buying-intent signals</Eyebrow>
          <h1 className="font-display mt-6 text-[clamp(2.7rem,6.2vw,5.4rem)] font-extrabold leading-[0.98] text-ink">
            <span className="hero-line block overflow-hidden pb-1">
              <span className="block">B2B data that</span>
            </span>
            <span className="hero-line block overflow-hidden pb-1">
              <span className="block">turns into</span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="block">
                <RotatingWord />
              </span>
            </span>
          </h1>
          <p className="hero-sub mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Verified company &amp; contact data, buying-intent signals and human-built lead lists — so your team spends less
            time searching and more time closing.
          </p>
          <div className="hero-cta mt-9 flex flex-wrap gap-3">
            <Button href="/book-demo" size="lg">
              Book a demo
            </Button>
            <Button href="/book-demo?sample=1" size="lg" variant="ghost">
              Get 50 free leads
            </Button>
          </div>
          <div className="hero-trust mt-10 flex flex-wrap items-center gap-5">
            <div className="flex -space-x-2.5">
              {[["RM", "#16a34a"], ["AM", "#2563eb"], ["CW", "#7c3aed"], ["TF", "#ea580c"], ["NO", "#0f766e"]].map(([x, c]) => (
                <span
                  key={x}
                  className="grid h-9 w-9 place-items-center rounded-full text-[11px] font-bold text-white ring-2 ring-white"
                  style={{ background: c }}
                >
                  {x}
                </span>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-0.5 text-sm text-muted">
                Trusted by <b className="text-ink">2,000+</b> revenue teams
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          {CHIPS.map((c) => (
            <div
              key={c.l}
              className="hero-chip absolute z-20 hidden whitespace-nowrap rounded-xl bg-white/90 px-3 py-2 shadow-lg ring-1 ring-black/5 backdrop-blur xl:block"
              style={{ left: c.x, top: c.y }}
            >
              <p className="font-display text-sm font-extrabold text-emerald-500">{c.v}</p>
              <p className="text-[10px] font-medium text-muted">{c.l}</p>
            </div>
          ))}
          <ProductMock />
        </div>
      </div>
    </section>
  );
}
