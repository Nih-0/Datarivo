"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, CalendarDays, GraduationCap, Hash, Search, ShieldAlert, Trophy, User } from "lucide-react";
import { normaliseCertId, parseCertId, rankFor } from "@/lib/academy";
import { CertificateSvg } from "./Certificate";
import { useEarnedCerts } from "./useCerts";

/**
 * Client-side certificate verification.
 * The ID is self-verifying (track + issue day + score + checksum), so this page can
 * validate it without a backend. Holder names are only known to the browser that earned it.
 * TODO: replace with server-side certificate registry
 */
export function VerifyCertificate() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const idParam = params.get("id") ?? "";
  const [value, setValue] = useState(idParam);
  const certs = useEarnedCerts();

  const result = idParam ? parseCertId(idParam) : null;
  const local = result?.valid ? certs.find((c) => c.id === result.id) : undefined;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const id = normaliseCertId(value);
    if (!id) return;
    setValue(id);
    router.replace(`${pathname}?id=${encodeURIComponent(id)}`, { scroll: false });
  }

  return (
    <div className="mx-auto max-w-3xl">
      <form onSubmit={submit} className="flex flex-col gap-3 rounded-3xl bg-white p-3 shadow-[0_30px_80px_-40px_rgba(74,44,245,0.45)] ring-1 ring-line sm:flex-row">
        <label className="flex flex-1 items-center gap-3 rounded-2xl bg-mist px-4 ring-1 ring-line focus-within:bg-white focus-within:ring-2 focus-within:ring-brand">
          <Search className="h-5 w-5 shrink-0 text-muted" />
          <span className="sr-only">Certificate ID</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="DRV-CEF-XXXX-XXXX-XX"
            spellCheck={false}
            autoCapitalize="characters"
            className="h-14 w-full bg-transparent font-mono text-base uppercase tracking-wider text-ink placeholder:normal-case placeholder:tracking-normal placeholder:text-muted/60 focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-brand px-7 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)] transition-all hover:bg-[#3f22e6]"
        >
          <BadgeCheck className="h-5 w-5" /> Verify
        </button>
      </form>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.id + String(result.valid)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            {result.valid ? (
              <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
                <div className="flex items-center gap-4 bg-emerald-50 px-7 py-6 ring-1 ring-emerald-100">
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"
                  >
                    <BadgeCheck className="h-6 w-6" />
                  </motion.span>
                  <div>
                    <p className="font-display text-xl font-extrabold text-emerald-800">Valid certificate</p>
                    <p className="text-sm text-emerald-800/70">This ID was issued by Datarivo Academy and passes all integrity checks.</p>
                  </div>
                </div>
                <dl className="grid gap-px bg-line sm:grid-cols-2">
                  {[
                    { Icon: GraduationCap, k: "Course", v: result.track.title },
                    { Icon: CalendarDays, k: "Issued", v: local?.issuedLabel ?? result.issuedLabel },
                    { Icon: Trophy, k: "Score", v: `${Math.round((result.score / 10) * 100)}% · ${rankFor(result.score) ?? ""} rank` },
                    { Icon: Hash, k: "Certificate ID", v: result.id, mono: true },
                  ].map((r) => (
                    <div key={r.k} className="flex items-start gap-3 bg-white px-7 py-5">
                      <r.Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      <div className="min-w-0">
                        <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{r.k}</dt>
                        <dd className={`mt-1 break-all font-semibold text-ink ${r.mono ? "font-mono" : ""}`}>{r.v}</dd>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-start gap-3 bg-white px-7 py-5 sm:col-span-2">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Holder</dt>
                      <dd className="mt-1 text-ink">
                        {local ? (
                          <span className="font-display text-lg font-bold">{local.name}</span>
                        ) : (
                          <span className="text-sm text-muted">The holder&apos;s name isn&apos;t stored publicly. Compare it with the name printed on the certificate you were shown.</span>
                        )}
                      </dd>
                    </div>
                  </div>
                </dl>
                {local && (
                  <div className="border-t border-line bg-mist p-5 sm:p-7">
                    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-40px_rgba(74,44,245,0.5)] ring-1 ring-line">
                      <CertificateSvg cert={local} idPrefix="verify" />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-start gap-4 rounded-3xl bg-white p-7 ring-1 ring-rose-200">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rose-500 text-white">
                  <ShieldAlert className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold text-ink">Not found</p>
                  <p className="mt-1 text-muted">{result.reason}</p>
                  <p className="mt-3 text-sm text-muted">
                    Certificate IDs look like <span className="font-mono text-ink">DRV-CEF-XXXX-XXXX-XX</span> and are printed in the top-right corner of every certificate.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!result && (
        <p className="mt-6 text-center text-sm text-muted">
          Enter the ID from the top-right corner of a certificate, or{" "}
          <Link href="/academy" className="font-semibold text-brand hover:underline">
            earn your own at Datarivo Academy
          </Link>
          .
        </p>
      )}
    </div>
  );
}
