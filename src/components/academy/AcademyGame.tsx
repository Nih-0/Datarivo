"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Clock,
  Flame,
  Gauge,
  Medal,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import {
  FAST_SECONDS,
  OPEN_EVENT,
  PASS_MARK,
  QUESTION_SECONDS,
  TRACKS,
  XP_CORRECT,
  XP_FAST,
  XP_STREAK,
  bestByTrack,
  formatIssueDate,
  getTrack,
  loadCerts,
  makeCertId,
  rankFor,
  saveCert,
  type EarnedCert,
  type Rank,
  type TrackId,
} from "@/lib/academy";
import { CertificateSvg, CertificateView } from "./Certificate";
import { TRACK_ICONS } from "./AchievementsShelf";
import { useEarnedCerts } from "./useCerts";

type Phase = "pick" | "quiz" | "result" | "claim" | "cert";
type Gain = { label: string; amount: number };

const RANK_ICON: Record<Rank, typeof Medal> = { Rookie: Medal, Pro: Award, Expert: Trophy };
const LETTERS = ["A", "B", "C", "D"];
const input =
  "w-full rounded-xl bg-mist px-4 py-3 text-sm text-ink ring-1 ring-line focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand";

/** Wall-clock helper — only ever called from event handlers / effects. */
const nowMs = () => Date.now();

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  const [initial] = useState(value);
  useEffect(() => {
    const from = prev.current;
    prev.current = value;
    const controls = animate(from, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toLocaleString("en-US");
      },
    });
    return () => controls.stop();
  }, [value]);
  return <span ref={ref}>{initial.toLocaleString("en-US")}</span>;
}

function Burst({ color = "#4a2cf5", count = 12, distance = 70 }: { color?: string; count?: number; distance?: number }) {
  return (
    <span className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        const d = distance * (i % 2 ? 0.7 : 1);
        return (
          <motion.span
            key={i}
            className="absolute h-2 w-2 rounded-full"
            style={{ background: i % 3 === 0 ? "#b6f36a" : i % 3 === 1 ? color : "#38d6ff" }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        );
      })}
    </span>
  );
}

function TimerRing({ remaining }: { remaining: number }) {
  const r = 20;
  const c = 2 * Math.PI * r;
  const frac = remaining / QUESTION_SECONDS;
  const color = remaining > QUESTION_SECONDS - FAST_SECONDS ? "#4a2cf5" : remaining > 8 ? "#7c5cff" : "#f59e0b";
  return (
    <div className="relative grid h-12 w-12 place-items-center">
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
        <circle cx="24" cy="24" r={r} fill="none" stroke="#e7e5f2" strokeWidth="4" />
        <circle cx="24" cy="24" r={r} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} style={{ transition: "stroke-dashoffset 0.25s linear, stroke 0.3s" }} />
      </svg>
      <span className="text-sm font-bold tabular-nums text-ink">{Math.ceil(remaining)}</span>
    </div>
  );
}

export function AcademyGame() {
  const root = useRef<HTMLDivElement>(null);
  const certs = useEarnedCerts();
  const best = bestByTrack(certs);

  const [phase, setPhase] = useState<Phase>("pick");
  const [trackId, setTrackId] = useState<TrackId>("cef");
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [gains, setGains] = useState<Gain[]>([]);
  const [qStart, setQStart] = useState(0);
  const [now, setNow] = useState(0);
  const [passTs, setPassTs] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", company: "" });
  const [cert, setCert] = useState<EarnedCert | null>(null);

  const track = getTrack(trackId) ?? TRACKS[0];
  const q = track.questions[qi];
  const score = results.filter(Boolean).length;
  const total = track.questions.length;
  const passed = score >= PASS_MARK;
  const rank = rankFor(score);
  const elapsed = Math.max(0, (now - qStart) / 1000);
  const remaining = Math.max(0, QUESTION_SECONDS - elapsed);

  function toTop() {
    requestAnimationFrame(() => {
      const el = root.current;
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function start(id: TrackId) {
    const t = nowMs();
    setTrackId(id);
    setQi(0);
    setPicked(null);
    setResults([]);
    setXp(0);
    setStreak(0);
    setBestStreak(0);
    setGains([]);
    setQStart(t);
    setNow(t);
    setPhase("quiz");
    toTop();
  }

  function answer(i: number) {
    if (picked !== null || phase !== "quiz") return;
    const secs = (nowMs() - qStart) / 1000;
    const correct = i === q.answer;
    const g: Gain[] = [];
    let s = 0;
    if (correct) {
      s = streak + 1;
      g.push({ label: "Correct", amount: XP_CORRECT });
      if (s >= 3) g.push({ label: `${s}x streak`, amount: XP_STREAK });
      if (secs <= FAST_SECONDS) g.push({ label: "Fast answer", amount: XP_FAST });
    }
    setPicked(i);
    setNow(nowMs());
    setStreak(s);
    setBestStreak((b) => Math.max(b, s));
    setGains(g);
    setXp((x) => x + g.reduce((sum, x2) => sum + x2.amount, 0));
    setResults((r) => [...r, correct]);
  }

  function next() {
    if (picked === null) return;
    if (qi + 1 >= total) {
      setPassTs(nowMs());
      setPhase("result");
      toTop();
      return;
    }
    const t = nowMs();
    setQi(qi + 1);
    setPicked(null);
    setGains([]);
    setQStart(t);
    setNow(t);
  }

  function claim(e: React.FormEvent) {
    e.preventDefault();
    const name = form.name.trim().replace(/\s+/g, " ").slice(0, 60);
    if (name.length < 2 || !rank) return;
    const ts = passTs || nowMs();
    const c: EarnedCert = {
      id: makeCertId(track, name, score, ts),
      track: track.id,
      name,
      email: form.email.trim() || undefined,
      company: form.company.trim() || undefined,
      score,
      total,
      xp,
      rank,
      issuedAt: ts,
      issuedLabel: formatIssueDate(ts),
    };
    saveCert(c);
    setCert(c);
    setPhase("cert");
    toTop();
  }

  // Soft timer tick
  useEffect(() => {
    if (phase !== "quiz" || picked !== null) return;
    const id = window.setInterval(() => setNow(nowMs()), 200);
    return () => window.clearInterval(id);
  }, [phase, picked, qi]);

  // Keyboard: 1-4 / A-D to answer, Enter for next
  useEffect(() => {
    if (phase !== "quiz") return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const k = e.key.toLowerCase();
      const idx = ["1", "2", "3", "4"].indexOf(k) >= 0 ? ["1", "2", "3", "4"].indexOf(k) : ["a", "b", "c", "d"].indexOf(k);
      if (idx >= 0 && picked === null) {
        e.preventDefault();
        answer(idx);
      } else if (e.key === "Enter" && picked !== null) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Open a stored certificate from the achievements shelf
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = loadCerts().find((c) => c.id === id);
      if (!found) return;
      setTrackId(found.track);
      setCert(found);
      setPhase("cert");
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const draft: EarnedCert = {
    id: `DRV-${track.code}-XXXX-XXXX-XX`,
    track: track.id,
    name: form.name.trim() || "Your Name",
    score,
    total,
    xp,
    rank: rank ?? "Rookie",
    issuedAt: passTs,
    issuedLabel: passTs ? formatIssueDate(passTs) : "",
  };

  return (
    <div ref={root} className="scroll-mt-28">
      <AnimatePresence mode="wait">
        {/* ---------------------------------------------------------- PICK */}
        {phase === "pick" && (
          <motion.div key="pick" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <div className="grid gap-5 lg:grid-cols-3">
              {TRACKS.map((t, i) => {
                const Icon = TRACK_ICONS[t.id];
                const earned = best[t.id];
                return (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6 }}
                    className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-line transition-shadow hover:shadow-[0_30px_80px_-40px_rgba(74,44,245,0.55)]"
                  >
                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40" style={{ background: t.accent }} />
                    <div className="flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${t.accent}, #8b77ff)` }}>
                        <Icon className="h-6 w-6" />
                      </span>
                      {earned ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-lime/40 px-3 py-1 text-xs font-semibold text-ink">
                          <Check className="h-3.5 w-3.5" /> {earned.rank} · {earned.score}/10
                        </span>
                      ) : (
                        <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">Track {i + 1}</span>
                      )}
                    </div>
                    <h3 className="font-display mt-6 text-2xl font-extrabold text-ink">{t.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{t.tagline}</p>
                    <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                      {[
                        { Icon: Gauge, label: t.difficulty },
                        { Icon: Clock, label: `${t.minutes} min` },
                        { Icon: Zap, label: `${t.xp.toLocaleString("en-US")} XP` },
                      ].map((m) => (
                        <div key={m.label} className="rounded-xl bg-mist px-2 py-2.5">
                          <m.Icon className="mx-auto h-4 w-4 text-brand" />
                          <p className="mt-1 text-xs font-semibold text-ink">{m.label}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-xs text-muted">10 questions · pass mark {PASS_MARK}/10 · certificate on pass</p>
                    <button
                      onClick={() => start(t.id)}
                      className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#3f22e6]"
                    >
                      {earned ? "Play again" : "Start track"}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ---------------------------------------------------------- QUIZ */}
        {phase === "quiz" && q && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5"
          >
            {/* header */}
            <div className="relative overflow-hidden bg-ink px-6 py-5 text-white sm:px-8">
              <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
              <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-brand/50 blur-3xl" />
              <div className="relative flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button onClick={() => setPhase("pick")} aria-label="Quit to tracks" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/20">
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-3">{track.title}</p>
                    <p className="font-display text-xl font-extrabold">
                      Level {qi + 1} <span className="text-white/40">/ {total}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <motion.div
                    key={`streak-${streak}`}
                    initial={{ scale: streak > 0 ? 1.35 : 1 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 12 }}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold ring-1 ${
                      streak >= 3 ? "bg-orange-500/20 text-orange-300 ring-orange-400/40" : "bg-white/10 text-white/70 ring-white/15"
                    }`}
                    title="Answer streak"
                  >
                    <Flame className={`h-4 w-4 ${streak >= 3 ? "fill-orange-400 text-orange-400" : ""}`} />
                    {streak}
                  </motion.div>
                  <div className="relative flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-sm font-bold text-ink">
                    <Zap className="h-4 w-4 fill-ink" />
                    <AnimatedNumber value={xp} /> XP
                    <AnimatePresence>
                      {picked !== null && gains.length > 0 && (
                        <motion.span
                          key={`gain-${qi}`}
                          initial={{ opacity: 0, y: 0 }}
                          animate={{ opacity: 1, y: -28 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.6 }}
                          className="absolute right-1 top-0 whitespace-nowrap text-xs font-extrabold text-lime"
                        >
                          +{gains.reduce((s, g) => s + g.amount, 0)}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
              {/* progress */}
              <div className="relative mt-5 flex gap-1.5">
                {track.questions.map((_, i) => (
                  <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className={`h-full rounded-full ${i < results.length ? (results[i] ? "bg-lime" : "bg-rose-400") : "bg-brand-3"}`}
                      initial={false}
                      animate={{ width: i < results.length ? "100%" : i === qi ? "35%" : "0%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* body */}
            <div className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div key={qi} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                  <div className="flex items-start justify-between gap-5">
                    <h3 className="font-display text-xl font-bold leading-snug text-ink sm:text-2xl">{q.q}</h3>
                    <div className="shrink-0 text-center">
                      {picked === null ? (
                        <TimerRing remaining={remaining} />
                      ) : (
                        <div className="grid h-12 w-12 place-items-center rounded-full bg-mist">
                          <Timer className="h-5 w-5 text-muted" />
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 h-5 text-xs text-muted">
                    {picked === null &&
                      (elapsed < FAST_SECONDS ? (
                        <span className="inline-flex items-center gap-1 text-brand">
                          <Sparkles className="h-3.5 w-3.5" /> Answer within {Math.ceil(FAST_SECONDS - elapsed)}s for +{XP_FAST} fast bonus
                        </span>
                      ) : remaining <= 0 ? (
                        "Time's up — no penalty, take your time."
                      ) : (
                        "No rush — the timer only affects bonus XP."
                      ))}
                  </p>

                  <div className="mt-5 grid gap-3">
                    {q.options.map((opt, i) => {
                      const isPicked = picked === i;
                      const isAnswer = q.answer === i;
                      const state = picked === null ? "idle" : isAnswer ? "right" : isPicked ? "wrong" : "dim";
                      return (
                        <motion.button
                          key={i}
                          onClick={() => answer(i)}
                          disabled={picked !== null}
                          animate={
                            state === "wrong" ? { x: [0, -10, 10, -6, 6, 0] } : state === "right" && isPicked ? { scale: [1, 1.03, 1] } : { x: 0, scale: 1 }
                          }
                          transition={{ duration: 0.45 }}
                          whileHover={picked === null ? { x: 4 } : undefined}
                          className={`relative flex items-center gap-4 rounded-2xl px-4 py-3.5 text-left text-[0.95rem] ring-1 transition-colors ${
                            state === "idle"
                              ? "bg-white text-ink ring-line hover:bg-brand-soft/50 hover:ring-brand/40"
                              : state === "right"
                                ? "bg-emerald-50 text-ink ring-2 ring-emerald-500"
                                : state === "wrong"
                                  ? "bg-rose-50 text-ink ring-2 ring-rose-500"
                                  : "bg-white text-muted opacity-60 ring-line"
                          }`}
                        >
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-bold ${
                              state === "right" ? "bg-emerald-500 text-white" : state === "wrong" ? "bg-rose-500 text-white" : "bg-mist text-brand"
                            }`}
                          >
                            {state === "right" ? <Check className="h-4 w-4" /> : state === "wrong" ? <X className="h-4 w-4" /> : LETTERS[i]}
                          </span>
                          <span className="flex-1">{opt}</span>
                          {state === "right" && isPicked && <Burst color="#10b981" />}
                        </motion.button>
                      );
                    })}
                  </div>

                  <AnimatePresence>
                    {picked !== null && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
                        <div className={`mt-5 rounded-2xl p-5 ${picked === q.answer ? "bg-emerald-50 ring-1 ring-emerald-200" : "bg-rose-50 ring-1 ring-rose-200"}`}>
                          <p className={`font-display font-bold ${picked === q.answer ? "text-emerald-700" : "text-rose-700"}`}>
                            {picked === q.answer ? (streak >= 3 ? `Correct! ${streak} in a row 🔥` : "Correct!") : "Not quite."}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{q.explain}</p>
                          {gains.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {gains.map((g, gi) => (
                                <motion.span
                                  key={g.label}
                                  initial={{ opacity: 0, scale: 0.6 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: 0.1 + gi * 0.12, type: "spring", stiffness: 400, damping: 15 }}
                                  className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-brand ring-1 ring-brand/20"
                                >
                                  <Zap className="h-3 w-3" /> +{g.amount} {g.label}
                                </motion.span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="mt-5 flex items-center justify-between gap-3">
                          <span className="hidden text-xs text-muted sm:inline">Tip: press Enter to continue · keys 1–4 to answer</span>
                          <button
                            onClick={next}
                            autoFocus
                            className="ml-auto inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#3f22e6]"
                          >
                            {qi + 1 >= total ? "See results" : "Next question"}
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* ---------------------------------------------------------- RESULT */}
        {phase === "result" && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] bg-white p-8 text-center shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5 sm:p-12"
          >
            <div className="pointer-events-none absolute -top-24 left-1/2 h-60 w-[30rem] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
            <div className="relative">
              <div className="relative mx-auto grid h-36 w-36 place-items-center">
                {passed && <Burst count={18} distance={120} />}
                <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="#efecff" strokeWidth="10" />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke={passed ? "#4a2cf5" : "#f43f5e"}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 52}
                    initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - score / total) }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div>
                  <p className="font-display text-4xl font-extrabold text-ink">
                    {score}
                    <span className="text-xl text-muted">/{total}</span>
                  </p>
                  <p className="text-xs font-semibold text-muted">{Math.round((score / total) * 100)}%</p>
                </div>
              </div>

              <h3 className="font-display mt-6 text-3xl font-extrabold text-ink sm:text-4xl">
                {passed ? (
                  <>
                    Track complete — <span className="text-gradient">you passed!</span>
                  </>
                ) : (
                  "So close. Run it back?"
                )}
              </h3>
              <p className="mx-auto mt-3 max-w-md text-muted">
                {passed
                  ? `You've earned the ${track.title} certificate. Claim it below.`
                  : `You need ${PASS_MARK}/${total} to earn the certificate. Review the explanations and try again — questions stay the same.`}
              </p>

              <div className="mx-auto mt-8 grid max-w-lg grid-cols-3 gap-3">
                <div className="rounded-2xl bg-mist p-4">
                  <Zap className="mx-auto h-5 w-5 text-brand" />
                  <p className="font-display mt-1 text-xl font-extrabold text-ink">
                    <AnimatedNumber value={xp} />
                  </p>
                  <p className="text-xs text-muted">XP earned</p>
                </div>
                <div className="rounded-2xl bg-mist p-4">
                  <Flame className="mx-auto h-5 w-5 text-orange-500" />
                  <p className="font-display mt-1 text-xl font-extrabold text-ink">{bestStreak}</p>
                  <p className="text-xs text-muted">Best streak</p>
                </div>
                <div className={`rounded-2xl p-4 ${rank ? "bg-gradient-to-br from-brand to-violet text-white" : "bg-mist"}`}>
                  {rank ? (
                    (() => {
                      const RI = RANK_ICON[rank];
                      return <RI className="mx-auto h-5 w-5 text-lime" />;
                    })()
                  ) : (
                    <Medal className="mx-auto h-5 w-5 text-muted" />
                  )}
                  <p className={`font-display mt-1 text-xl font-extrabold ${rank ? "text-white" : "text-muted"}`}>{rank ?? "—"}</p>
                  <p className={`text-xs ${rank ? "text-white/70" : "text-muted"}`}>{rank ? "Badge earned" : "No badge yet"}</p>
                </div>
              </div>

              <div className="mt-6 flex justify-center gap-1.5">
                {results.map((r, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className={`grid h-6 w-6 place-items-center rounded-full text-white ${r ? "bg-emerald-500" : "bg-rose-400"}`}
                    title={`Question ${i + 1}: ${r ? "correct" : "incorrect"}`}
                  >
                    {r ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                  </motion.span>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted">Ranks: Rookie 7/10 · Pro 8–9/10 · Expert 10/10</p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {passed ? (
                  <>
                    <button
                      onClick={() => {
                        setPhase("claim");
                        toTop();
                      }}
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#3f22e6]"
                    >
                      <Award className="h-4 w-4" /> Claim your certificate
                    </button>
                    {score < total && (
                      <button onClick={() => start(track.id)} className="inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-ink ring-1 ring-line hover:bg-brand-soft/60">
                        <RotateCcw className="h-4 w-4" /> Retry for a higher rank
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => start(track.id)}
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#3f22e6]"
                    >
                      <RotateCcw className="h-4 w-4" /> Retry track
                    </button>
                    <button onClick={() => setPhase("pick")} className="inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-ink ring-1 ring-line hover:bg-brand-soft/60">
                      Pick another track
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* ---------------------------------------------------------- CLAIM */}
        {phase === "claim" && (
          <motion.div
            key="claim"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mx-auto grid max-w-6xl items-center gap-8 rounded-[2rem] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5 sm:p-10 lg:grid-cols-[1fr_1.3fr]"
          >
            <form onSubmit={claim}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Almost there</p>
              <h3 className="font-display mt-2 text-3xl font-extrabold text-ink">Whose name goes on the certificate?</h3>
              <p className="mt-2 text-sm text-muted">Use your name exactly as you&apos;d like it to appear — it can&apos;t be edited later.</p>
              <div className="mt-6 grid gap-4">
                <label className="text-sm font-medium text-ink">
                  Full name
                  <input
                    required
                    minLength={2}
                    maxLength={60}
                    autoFocus
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`${input} mt-1.5`}
                    placeholder="Jane Cooper"
                    autoComplete="name"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium text-ink">
                    Email <span className="font-normal text-muted">(optional)</span>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`${input} mt-1.5`} placeholder="jane@company.com" autoComplete="email" />
                  </label>
                  <label className="text-sm font-medium text-ink">
                    Company <span className="font-normal text-muted">(optional)</span>
                    <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={`${input} mt-1.5`} placeholder="Acme Inc." autoComplete="organization" />
                  </label>
                </div>
                <p className="text-xs text-muted">Add your email and we&apos;ll send you a copy. Your certificate is also saved in this browser.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#3f22e6]"
                >
                  <Sparkles className="h-4 w-4" /> Issue my certificate
                </button>
                <button type="button" onClick={() => setPhase("result")} className="inline-flex h-12 items-center gap-2 rounded-full px-5 font-semibold text-muted hover:text-ink">
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
              </div>
            </form>
            <div className="overflow-hidden rounded-2xl shadow-[0_30px_80px_-40px_rgba(74,44,245,0.6)] ring-1 ring-line">
              <CertificateSvg cert={draft} idPrefix="draft" />
            </div>
          </motion.div>
        )}

        {/* ---------------------------------------------------------- CERT */}
        {phase === "cert" && cert && (
          <motion.div key="cert" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="mx-auto max-w-5xl">
            <div className="mb-6 text-center">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-lime/40 px-3 py-1 text-xs font-semibold text-ink">
                <ShieldCheck className="h-3.5 w-3.5" /> Certificate issued · {cert.id}
              </p>
              <h3 className="font-display mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
                Congratulations, <span className="text-gradient">{cert.name.split(" ")[0]}</span>!
              </h3>
              {/* MOCK: nothing is emailed yet — wire this to your ESP / CRM later. */}
              {cert.email && (
                <p className="mt-2 text-sm text-muted">
                  A copy is on its way to <span className="font-semibold text-ink">{cert.email}</span>.
                </p>
              )}
            </div>
            <CertificateView cert={cert} />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={() => setPhase("pick")} className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-ink ring-1 ring-line hover:bg-brand-soft/60">
                <ArrowLeft className="h-4 w-4" /> Back to tracks
              </button>
              <Link
                href={`/academy/verify?id=${encodeURIComponent(cert.id)}`}
                className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-brand ring-1 ring-brand/20 hover:bg-brand-soft/60"
              >
                <ShieldCheck className="h-4 w-4" /> Open verification page
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
