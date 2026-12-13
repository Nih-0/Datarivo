"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

/** MOCK contact form — simulates a submit; nothing is sent. */
export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const input = "w-full rounded-xl bg-mist px-4 py-3 text-sm text-ink ring-1 ring-line focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand";
  return (
    <div className="rounded-[2rem] bg-white p-8 shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5">
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div key="d" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-16 text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-brand" />
            <p className="font-display mt-5 text-3xl font-extrabold text-ink">Message received!</p>
            <p className="mt-2 text-muted">We&apos;ll be in touch shortly. (Demo mode — nothing was sent.)</p>
          </motion.div>
        ) : (
          <motion.form
            key="f"
            exit={{ opacity: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              setState("sending");
              setTimeout(() => setState("done"), 1200);
            }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <input required placeholder="Full name" className={input} />
            <input required type="email" placeholder="Work email" className={input} />
            <input placeholder="Company" className={input} />
            <input placeholder="Phone (optional)" className={input} />
            <select className={`${input} sm:col-span-2`} defaultValue="">
              <option value="" disabled>What do you need?</option>
              <option>B2B data / lead lists</option>
              <option>Data enrichment</option>
              <option>Buying intent</option>
              <option>Custom market research</option>
              <option>Partnership</option>
            </select>
            <textarea required rows={5} placeholder="Tell us about your ICP and goals…" className={`${input} sm:col-span-2`} />
            <button disabled={state === "sending"} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white shadow-lg shadow-brand/30 hover:bg-[#3f22e6] sm:col-span-2">
              {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {state === "sending" ? "Sending…" : "Send message"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
