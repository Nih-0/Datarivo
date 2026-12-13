"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Check, Clock, Video, CalendarCheck, ArrowLeft } from "lucide-react";
import { INDUSTRIES } from "@/lib/site";

/**
 * MOCK demo booking: a 3-step flow (details → date/time → confirm).
 * Nothing is sent anywhere. Replace `submit()` with your calendar / CRM integration.
 */
const SLOTS = ["09:00", "09:30", "10:30", "11:00", "13:00", "14:30", "15:00", "16:30"];
const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function DemoBooking({ defaultIndustry = "", sample = false }: { defaultIndustry?: string; sample?: boolean }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", company: "", size: "11-50", industry: defaultIndustry, goal: sample ? "Free 50-lead sample" : "Book a demo" });
  const today = useMemo(() => startOfDay(new Date()), []);
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);

  const days = useMemo(() => {
    const first = new Date(month);
    const pad = first.getDay();
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(pad).fill(null), ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  }, [month]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value });
  const input = "w-full rounded-xl bg-mist px-4 py-3 text-sm text-ink ring-1 ring-line focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand";

  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_100px_-40px_rgba(74,44,245,0.45)] ring-1 ring-black/5">
      {/* progress */}
      <div className="flex border-b border-line">
        {["Your details", "Pick a time", "Confirmed"].map((l, i) => (
          <div key={l} className={`relative flex-1 px-4 py-4 text-center text-xs font-semibold sm:text-sm ${i <= step ? "text-brand" : "text-muted"}`}>
            <span className={`mr-2 inline-grid h-6 w-6 place-items-center rounded-full text-xs ${i < step ? "bg-brand text-white" : i === step ? "bg-brand-soft text-brand" : "bg-mist"}`}>
              {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </span>
            <span className="hidden sm:inline">{l}</span>
            {i === step && <motion.span layoutId="demo-step" className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" />}
          </div>
        ))}
      </div>

      <div className="p-6 sm:p-9">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.form
              key="s0"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              onSubmit={(e) => {
                e.preventDefault();
                setStep(1);
              }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <label className="text-sm font-medium text-ink">
                Full name
                <input required value={form.name} onChange={set("name")} className={`${input} mt-1.5`} placeholder="Jane Cooper" />
              </label>
              <label className="text-sm font-medium text-ink">
                Work email
                <input required type="email" value={form.email} onChange={set("email")} className={`${input} mt-1.5`} placeholder="jane@company.com" />
              </label>
              <label className="text-sm font-medium text-ink">
                Company
                <input required value={form.company} onChange={set("company")} className={`${input} mt-1.5`} placeholder="Acme Inc." />
              </label>
              <label className="text-sm font-medium text-ink">
                Team size
                <select value={form.size} onChange={set("size")} className={`${input} mt-1.5`}>
                  {["1-10", "11-50", "51-200", "201-1000", "1000+"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium text-ink">
                Target industry
                <select value={form.industry} onChange={set("industry")} className={`${input} mt-1.5`}>
                  <option value="">Multiple / not sure</option>
                  {INDUSTRIES.map((i) => (
                    <option key={i.slug} value={i.slug}>
                      {i.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium text-ink">
                I&apos;m interested in
                <select value={form.goal} onChange={set("goal")} className={`${input} mt-1.5`}>
                  {["Book a demo", "Free 50-lead sample", "Custom list build", "Data enrichment", "Market research"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <button className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-[#3f22e6] sm:col-span-2">
                Continue <ChevronRight className="h-4 w-4" />
              </button>
            </motion.form>
          )}

          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-display text-lg font-bold text-ink">{month.toLocaleString("en-US", { month: "long", year: "numeric" })}</p>
                    <div className="flex gap-1">
                      <button
                        aria-label="Previous month"
                        disabled={month <= new Date(today.getFullYear(), today.getMonth(), 1)}
                        onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
                        className="grid h-9 w-9 place-items-center rounded-full hover:bg-mist disabled:opacity-30"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="grid h-9 w-9 place-items-center rounded-full hover:bg-mist">
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted">
                    {DOW.map((d) => (
                      <span key={d} className="py-1">{d}</span>
                    ))}
                  </div>
                  <div className="mt-1 grid grid-cols-7 gap-1">
                    {days.map((d, i) => {
                      if (!d) return <span key={i} />;
                      const disabled = d <= today || d.getDay() === 0 || d.getDay() === 6;
                      const sel = date?.getTime() === d.getTime();
                      return (
                        <button
                          key={i}
                          disabled={disabled}
                          onClick={() => {
                            setDate(d);
                            setSlot(null);
                          }}
                          className={`aspect-square rounded-xl text-sm font-semibold transition ${
                            sel ? "bg-brand text-white shadow-lg shadow-brand/30" : disabled ? "text-muted/40" : "bg-brand-soft/60 text-brand hover:bg-brand-soft"
                          }`}
                        >
                          {d.getDate()}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-ink">{date ? date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }) : "Select a date"}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" /> 30 min · <Video className="h-3.5 w-3.5" /> Video call
                  </p>
                  <div className="thin-scroll mt-4 grid max-h-72 grid-cols-2 gap-2 overflow-y-auto">
                    {date ? (
                      SLOTS.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSlot(s)}
                          className={`rounded-xl py-2.5 text-sm font-semibold ring-1 transition ${slot === s ? "bg-ink text-white ring-ink" : "text-brand ring-brand/30 hover:ring-brand"}`}
                        >
                          {s}
                        </button>
                      ))
                    ) : (
                      <p className="col-span-2 rounded-xl bg-mist p-4 text-sm text-muted">Weekdays only. Times shown in your local time zone.</p>
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-between">
                <button onClick={() => setStep(0)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink">
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  disabled={!date || !slot}
                  onClick={() => setStep(2)}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-lg shadow-brand/30 transition disabled:opacity-40"
                >
                  Confirm booking <Check className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
              <motion.span
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", damping: 12, delay: 0.1 }}
                className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-brand to-violet text-white shadow-xl shadow-brand/40"
              >
                <CalendarCheck className="h-9 w-9" />
              </motion.span>
              <h3 className="font-display mt-6 text-3xl font-extrabold text-ink">You&apos;re booked, {form.name.split(" ")[0] || "there"}!</h3>
              <p className="mx-auto mt-3 max-w-md text-muted">
                {date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at {slot}. A calendar invite would be sent to{" "}
                <b className="text-ink">{form.email}</b>.
              </p>
              <p className="mx-auto mt-6 w-fit rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                Demo mode — no booking was actually created
              </p>
              <button
                onClick={() => {
                  setStep(0);
                  setDate(null);
                  setSlot(null);
                }}
                className="mt-6 text-sm font-semibold text-brand hover:underline"
              >
                Book another
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
