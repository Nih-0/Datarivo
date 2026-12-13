"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Sparkles, RotateCcw } from "lucide-react";

type Msg = { id: number; from: "bot" | "user"; text: string; links?: { label: string; href: string }[] };

/**
 * MOCK assistant. Replies are scripted with simple keyword matching so the
 * UI can be demoed before a real backend (LLM / CRM) is wired in.
 * Swap `reply()` for an API call later.
 */
const INTENTS: { keys: string[]; text: string; links?: Msg["links"] }[] = [
  {
    keys: ["price", "pricing", "cost", "plan", "expensive", "cheap"],
    text: "Plans start with a monthly Starter tier for small teams, a Growth tier with enrichment + intent, and custom Enterprise contracts. Every plan includes verified emails and a bounce-back credit guarantee.",
    links: [{ label: "See pricing", href: "/pricing" }],
  },
  {
    keys: ["demo", "call", "meeting", "talk", "sales"],
    text: "Happy to set that up! A 30-minute demo walks through your ICP, a live list build and a free sample of 50 verified leads.",
    links: [{ label: "Book a demo", href: "/book-demo" }],
  },
  {
    keys: ["sample", "free", "trial", "test"],
    text: "You can get a free sample of 50 verified contacts matched to your ICP — no credit card. Just tell us your target industry, region and job titles on the demo page.",
    links: [{ label: "Claim free sample", href: "/book-demo" }],
  },
  {
    keys: ["accurate", "accuracy", "verified", "bounce", "quality"],
    text: "Emails are verified in a multi-step waterfall (syntax, domain, SMTP and catch-all checks) plus human review on custom lists. That's how we hold 98% email accuracy, and we credit back anything that bounces.",
  },
  {
    keys: ["coverage", "how many", "database", "size", "records", "countries"],
    text: "Datarivo covers 280M+ company profiles and 42M+ decision-makers across 150+ markets, with firmographics, technographics and direct dials.",
    links: [{ label: "B2B data solutions", href: "/solutions/b2b-data-solutions" }],
  },
  {
    keys: ["industry", "industries", "healthcare", "finance", "manufacturing", "real estate", "retail", "construction"],
    text: "We maintain dedicated databases for 12+ core industries — from healthcare and banking to construction and oil & gas — plus custom builds for niche verticals.",
    links: [{ label: "Browse industries", href: "/industries" }],
  },
  {
    keys: ["zoominfo", "apollo", "lusha", "cognism", "compare", "vs", "alternative", "competitor"],
    text: "Good question! Datarivo pairs a verified database with human-built custom lists and research, on flexible monthly plans. We've written fair, side-by-side comparisons with the major vendors.",
    links: [{ label: "Compare vendors", href: "/compare" }],
  },
  {
    keys: ["gdpr", "ccpa", "compliance", "legal", "privacy"],
    text: "Our data is sourced and processed with GDPR and CCPA in mind — documented sources, opt-out handling and suppression lists. Our compliance guide covers the details.",
    links: [{ label: "Privacy policy", href: "/privacy-policy" }],
  },
  {
    keys: ["intent", "signal", "buying", "ready"],
    text: "Buying-intent data shows which accounts are actively researching your category, scored weekly, so your reps can prioritise the accounts most likely to convert now.",
    links: [{ label: "Buying intent", href: "/solutions/buying-intent" }],
  },
  {
    keys: ["crm", "salesforce", "hubspot", "integrat", "api", "export", "csv"],
    text: "Lists can be delivered as CSV/XLSX, synced to Salesforce, HubSpot or Outreach, or pulled programmatically via our enrichment API.",
  },
  {
    keys: ["hi", "hello", "hey", "yo"],
    text: "Hey there 👋 I can help with pricing, data coverage, a free sample, or booking a demo. What are you working on?",
  },
];

const FALLBACK: Msg["links"] = [
  { label: "Book a demo", href: "/book-demo" },
  { label: "Contact us", href: "/contact" },
];

function reply(input: string): Omit<Msg, "id"> {
  const q = input.toLowerCase();
  const hit = INTENTS.find((i) => i.keys.some((k) => (k.length <= 3 ? new RegExp(`\\b${k}\\b`).test(q) : q.includes(k))));
  if (hit) return { from: "bot", text: hit.text, links: hit.links };
  return {
    from: "bot",
    text: "Great question — a data specialist can answer that precisely. Want me to connect you, or would you like to see a quick demo?",
    links: FALLBACK,
  };
}

const QUICK = ["What does pricing look like?", "Get a free sample", "How accurate is your data?", "Datarivo vs ZoomInfo?"];

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [nudge, setNudge] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 0, from: "bot", text: "Hi! I'm Rivo, Datarivo's data assistant. Ask me about coverage, pricing, or grab a free sample of 50 verified leads." },
  ]);
  const idRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setNudge(true), 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    setMsgs((m) => [...m, { id: idRef.current++, from: "user", text: t }]);
    setInput("");
    setTyping(true);
    const r = reply(t);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { ...r, id: idRef.current++ }]);
    }, 700 + Math.min(1400, r.text.length * 8));
  };

  return (
    <>
      <AnimatePresence>
        {nudge && !open && (
          <motion.button
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            onClick={() => {
              setOpen(true);
              setNudge(false);
            }}
            className="fixed bottom-24 right-5 z-[70] max-w-[240px] rounded-2xl rounded-br-sm bg-white p-3.5 text-left text-sm text-ink shadow-[0_20px_50px_-15px_rgba(7,10,31,0.35)] ring-1 ring-black/5"
          >
            👋 Want a <b>free sample of 50 verified leads</b> for your ICP?
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        aria-label={open ? "Close chat" : "Open chat"}
        onClick={() => {
          setOpen((o) => !o);
          setNudge(false);
        }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-[70] grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand to-violet text-white shadow-[0_15px_40px_-10px_rgba(74,44,245,0.9)]"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-brand/30 [animation-duration:2.5s]" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "c"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
            {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-24 right-3 z-[70] flex h-[min(620px,calc(100vh-130px))] w-[calc(100vw-24px)] max-w-[390px] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_40px_100px_-30px_rgba(7,10,31,0.5)] ring-1 ring-black/5 sm:right-5"
            data-lenis-prevent
          >
            <div className="relative overflow-hidden bg-ink px-5 pb-5 pt-5 text-white">
              <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-brand/60 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white">
                  <Image src="/mark.png" alt="" width={28} height={27} className="animate-spin-slow" />
                </span>
                <div className="flex-1">
                  <p className="font-display font-bold">Rivo · Data Assistant</p>
                  <p className="flex items-center gap-1.5 text-xs text-white/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Online · replies instantly
                  </p>
                </div>
                <button
                  aria-label="Restart conversation"
                  onClick={() => setMsgs((m) => m.slice(0, 1))}
                  className="rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
              <p className="relative mt-3 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-3">
                <Sparkles className="h-3 w-3" /> Demo mode
              </p>
            </div>

            <div ref={scrollRef} className="thin-scroll flex-1 space-y-3 overflow-y-auto bg-mist px-4 py-4">
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.from === "user" ? "rounded-br-sm bg-brand text-white" : "rounded-bl-sm bg-white text-ink ring-1 ring-black/5"
                    }`}
                  >
                    {m.text}
                    {m.links && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {m.links.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand hover:bg-brand hover:text-white"
                          >
                            {l.label} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3.5 ring-1 ring-black/5">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-brand-2"
                      animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}
              {msgs.length === 1 && !typing && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {QUICK.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-ink ring-1 ring-brand/20 transition hover:bg-brand hover:text-white"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-line bg-white p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about data, pricing, demos…"
                className="flex-1 rounded-full bg-mist px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
              <button
                aria-label="Send"
                disabled={!input.trim() || typing}
                className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white transition disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
