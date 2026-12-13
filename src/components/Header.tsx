"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./ui/Logo";
import { Icon } from "./ui/Icon";
import { NAV, SOLUTIONS, INDUSTRIES, FREE_TOOLS } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<null | "solutions" | "industries" | "tools">(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5" onMouseLeave={() => setOpen(null)}>
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled || open ? "glass shadow-[0_10px_40px_-15px_rgba(7,10,31,0.25)] ring-1 ring-black/5" : "bg-transparent"
        }`}
      >
        <Logo />
        <nav className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((item) =>
            item.mega ? (
              <button
                key={item.label}
                onMouseEnter={() => setOpen(item.mega!)}
                onClick={() => setOpen(open === item.mega ? null : item.mega!)}
                className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  open === item.mega ? "bg-brand-soft text-brand" : "text-ink/80 hover:text-ink"
                }`}
              >
                {item.label}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open === item.mega ? "rotate-180" : ""}`} />
              </button>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setOpen(null)}
                className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/contact" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-ink/80 hover:text-ink xl:inline-flex">
            Contact
          </Link>
          <Link
            href="/book-demo"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand hover:shadow-[0_10px_30px_-10px_rgba(74,44,245,0.9)]"
          >
            Book a demo
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <button className="rounded-xl p-2 lg:hidden" aria-label="Open menu" onClick={() => setMobile(true)}>
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mega menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2 hidden max-w-7xl overflow-hidden rounded-2xl p-3 shadow-[0_30px_80px_-30px_rgba(7,10,31,0.35)] ring-1 ring-black/5 lg:block"
          >
            {open === "solutions" ? (
              <div className="grid grid-cols-[1fr_1fr_1fr_300px] gap-1">
                {SOLUTIONS.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/solutions/${s.slug}`}
                    onClick={() => setOpen(null)}
                    className="group flex gap-3 rounded-xl p-4 transition-colors hover:bg-brand-soft/70"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-violet text-white shadow-lg shadow-brand/30">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-brand">{s.name}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-muted">{s.blurb}</span>
                    </span>
                  </Link>
                ))}
                <div className="col-start-4 row-span-2 row-start-1 flex flex-col justify-between rounded-xl bg-ink p-5 text-white">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand-3">Free sample</p>
                    <p className="font-display mt-2 text-xl font-bold leading-tight">Get 50 verified leads matched to your ICP.</p>
                  </div>
                  <Link
                    href="/book-demo"
                    onClick={() => setOpen(null)}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-soft"
                  >
                    Claim sample <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : open === "tools" ? (
              <div className="grid grid-cols-[1fr_1fr_1fr_300px] gap-1">
                {FREE_TOOLS.map((t) => (
                  <Link
                    key={t.slug}
                    href={t.href}
                    onClick={() => setOpen(null)}
                    className="group flex gap-3 rounded-xl p-4 transition-colors hover:bg-brand-soft/70"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon name={t.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="flex items-center gap-2 font-semibold text-ink group-hover:text-brand">
                        {t.name}
                        {t.tag && <span className="rounded-full bg-lime/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink">{t.tag}</span>}
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-muted">{t.blurb}</span>
                    </span>
                  </Link>
                ))}
                <Link
                  href="/tools"
                  onClick={() => setOpen(null)}
                  className="group flex items-center gap-3 rounded-xl p-4 text-sm font-semibold text-brand hover:bg-brand-soft/70"
                >
                  View all free tools <ArrowUpRight className="h-4 w-4" />
                </Link>
                <div className="col-start-4 row-span-2 row-start-1 flex flex-col justify-between rounded-xl bg-ink p-5 text-white">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-lime">Datarivo Academy</p>
                    <p className="font-display mt-2 text-xl font-bold leading-tight">Pass the cold email quiz and earn a free certificate.</p>
                  </div>
                  <Link
                    href="/academy"
                    onClick={() => setOpen(null)}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-soft"
                  >
                    Start the challenge <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-1">
                {INDUSTRIES.map((i) => (
                  <Link
                    key={i.slug}
                    href={`/industries/${i.slug}`}
                    onClick={() => setOpen(null)}
                    className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-brand-soft/70"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon name={i.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink">{i.name}</span>
                      <span className="block text-xs text-muted">{i.companies} companies</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobile(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button onClick={() => setMobile(false)} aria-label="Close menu" className="rounded-xl p-2">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-1">
                {[...NAV, { label: "Academy", href: "/academy" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }].map((n) => (
                  <Link
                    key={n.label}
                    href={n.href}
                    onClick={() => setMobile(false)}
                    className="font-display rounded-xl px-3 py-3 text-2xl font-bold text-ink hover:bg-brand-soft"
                  >
                    {n.label}
                  </Link>
                ))}
              </nav>
              <Link
                href="/book-demo"
                onClick={() => setMobile(false)}
                className="mt-auto rounded-full bg-brand py-4 text-center font-semibold text-white"
              >
                Book a demo
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
