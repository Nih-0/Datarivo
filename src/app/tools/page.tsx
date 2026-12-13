import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Inbox, Trophy } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { FinalCta } from "@/components/home/Sections";
import { FREE_TOOLS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Cold Email Tools — Verifier, Permutator, DMARC & Warm-up Calculator",
  description:
    "Free tools for B2B outbound: verify emails, find email patterns, check MX/SPF/DMARC, generate a DMARC record and plan mailbox warm-up. No sign-up required.",
  alternates: { canonical: "/tools" },
};

export default function ToolsHub() {
  return (
    <>
      <PageHero
        center
        eyebrow="Free tools"
        title={<>Free tools for <span className="text-gradient">better cold email</span>.</>}
        sub="The same checks our team runs before every campaign. Free to use, no sign-up, no credit card."
        crumbs={[{ label: "Free tools" }]}
      />
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FREE_TOOLS.map((t) => (
            <Link
              key={t.slug}
              href={t.href}
              className="group flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[0_30px_70px_-35px_rgba(74,44,245,0.45)] hover:ring-brand/30"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon name={t.icon} className="h-5 w-5" />
                </span>
                {t.tag && <span className="rounded-full bg-lime/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink">{t.tag}</span>}
              </div>
              <h2 className="font-display mt-6 text-xl font-bold text-ink">{t.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{t.blurb}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Use it free <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
          <Link href="/academy" className="group relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-violet p-7 text-white transition hover:-translate-y-1">
            <Trophy className="absolute -bottom-6 -right-6 h-40 w-40 text-white/10" />
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20"><Trophy className="h-5 w-5" /></span>
            <h2 className="font-display mt-6 text-xl font-bold">Datarivo Academy</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">Three short challenges on deliverability, list building and copywriting. Pass one and get a certificate with your name.</p>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">Start the challenge <ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>

        <Link href="/mailboxes" className="group mt-5 flex flex-col items-start gap-6 rounded-3xl bg-ink p-8 text-white sm:flex-row sm:items-center">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand/40 text-brand-3"><Inbox className="h-6 w-6" /></span>
          <div className="flex-1">
            <p className="font-display text-2xl font-bold">Need sending infrastructure?</p>
            <p className="mt-1 text-white/60">Pre-warmed Google Workspace, Microsoft 365 and SMTP mailboxes with DNS set up for you, from $2.50 per mailbox.</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink group-hover:bg-brand-soft">
            Browse mailboxes <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </section>
      <FinalCta />
    </>
  );
}
