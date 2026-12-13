import type { Metadata } from "next";
import { Suspense } from "react";
import { Check, Flame, Globe, LifeBuoy, Minus, Server, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/compare/CompareParts";
import { FinalCta } from "@/components/home/Sections";
import { MailboxStore } from "@/components/mailboxes/MailboxStore";

export const metadata: Metadata = {
  title: "Buy Pre-Warmed Cold Email Mailboxes — Google, Microsoft 365 & SMTP",
  description:
    "Order pre-warmed cold email mailboxes on Google Workspace, Microsoft 365 or private SMTP. Domains, SPF/DKIM/DMARC setup and 21-day warm-up included. From $2.50 per mailbox.",
  alternates: { canonical: "/mailboxes" },
};

const FAQ = [
  { q: "What does “pre-warmed” mean?", a: "Before you send a single cold email, each mailbox spends 21 days exchanging real, engaged conversations on our private warm-up network. Volume ramps gradually so providers learn to trust the mailbox and domain." },
  { q: "How many mailboxes should I put on one domain?", a: "We recommend a maximum of three mailboxes per domain. It limits the blast radius if one domain picks up a reputation issue and keeps per-domain volume well inside provider thresholds." },
  { q: "Will you use my main company domain?", a: "No. We register lookalike domains (e.g. tryacme.com) that redirect to your website, so your primary domain and day-to-day email are never exposed to cold outreach risk." },
  { q: "Which sequencers do the mailboxes work with?", a: "Any tool that connects via OAuth, IMAP/SMTP or app passwords — including Instantly, Smartlead, Lemlist, Apollo, Outreach and HubSpot. We deliver credentials as a CSV ready for bulk import." },
  { q: "What happens if a mailbox gets flagged or suspended?", a: "Our replacement guarantee covers it: we swap the mailbox (and the domain if needed) and re-warm it at no extra cost while your subscription is active." },
  { q: "Is checkout live?", a: "Not yet. This page currently runs in demo mode — you can configure and submit an order to see the flow, but no payment is taken. Contact us and we'll provision your order manually." },
];

const COMPARE: { label: string; google: string | boolean; microsoft: string | boolean; smtp: string | boolean }[] = [
  { label: "Price / mailbox / month", google: "$4.50", microsoft: "$3.75", smtp: "$2.50" },
  { label: "Safe cold sends / day", google: "~30", microsoft: "~25", smtp: "~40" },
  { label: "Best for prospects on", google: "Gmail / Workspace", microsoft: "Outlook / Exchange", smtp: "Mixed, high volume" },
  { label: "Dedicated IPs", google: false, microsoft: false, smtp: true },
  { label: "Auto DNS (SPF, DKIM, DMARC)", google: true, microsoft: true, smtp: true },
  { label: "21-day pre-warm available", google: true, microsoft: true, smtp: true },
  { label: "OAuth sign-in for sequencers", google: true, microsoft: true, smtp: false },
  { label: "Replacement guarantee", google: true, microsoft: true, smtp: true },
];

const WHY = [
  { icon: Server, t: "Dedicated IPs for SMTP", d: "Private SMTP mailboxes send from IP pools reserved for your account — no shared reputation with other senders." },
  { icon: Globe, t: "Automatic DNS", d: "Domains are registered and SPF, DKIM, DMARC, MX and custom tracking records are configured within two hours." },
  { icon: Flame, t: "Warm-up included", d: "Every mailbox keeps a light maintenance warm-up running after launch, so reputation stays healthy as you scale." },
  { icon: LifeBuoy, t: "Replacement guarantee", d: "If a mailbox or domain gets flagged, we replace and re-warm it at no cost while your subscription is active." },
];

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Check className="mx-auto h-5 w-5 text-brand" aria-label="Yes" />;
  if (v === false) return <Minus className="mx-auto h-5 w-5 text-muted/60" aria-label="No" />;
  return <span className="font-medium text-ink">{v}</span>;
}

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function MailboxesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero
        center
        eyebrow="Cold email infrastructure"
        title={<>Buy <span className="text-gradient">pre-warmed</span> cold email mailboxes.</>}
        sub="Google Workspace, Microsoft 365 or private SMTP — with domains, DNS and a 21-day warm-up handled for you. Ready to plug into your sequencer."
        crumbs={[{ label: "Mailboxes" }]}
      >
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-lime/25 px-3 py-1 text-xs font-semibold text-ink ring-1 ring-lime">
            <ShieldCheck className="h-3.5 w-3.5" /> Demo mode — no payment is taken
          </span>
          <Button href="/tools/mailbox-calculator" variant="ghost" size="sm">
            Not sure how many? Use the calculator
          </Button>
        </div>
      </PageHero>

      <Suspense fallback={<div className="mx-auto h-[40rem] max-w-7xl animate-pulse rounded-[2rem] bg-mist px-5" />}>
        <MailboxStore />
      </Suspense>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold text-ink">Compare providers</h2>
          <p className="mt-3 max-w-2xl text-muted">Most teams mix providers to match their prospects&apos; inboxes. Here&apos;s how the three options stack up.</p>
        </Reveal>
        <div className="mt-10 overflow-x-auto rounded-3xl bg-white ring-1 ring-line">
          <table className="w-full min-w-[40rem] text-sm">
            <thead>
              <tr className="border-b border-line bg-mist text-left">
                <th className="px-6 py-4 font-semibold text-muted" scope="col">Feature</th>
                <th className="px-6 py-4 text-center font-semibold text-ink" scope="col">Google Workspace</th>
                <th className="px-6 py-4 text-center font-semibold text-ink" scope="col">Microsoft 365</th>
                <th className="px-6 py-4 text-center font-semibold text-ink" scope="col">Private SMTP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPARE.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="px-6 py-4 text-left font-medium text-muted">{r.label}</th>
                  <td className="px-6 py-4 text-center"><Cell v={r.google} /></td>
                  <td className="px-6 py-4 text-center"><Cell v={r.microsoft} /></td>
                  <td className="px-6 py-4 text-center"><Cell v={r.smtp} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">Send limits are conservative rules of thumb for cold outreach, not provider hard limits.</p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold text-ink">Why buy mailboxes from us</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <Reveal key={w.t} delay={i * 0.06} className="rounded-3xl bg-white p-7 ring-1 ring-line">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                <w.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display mt-5 text-lg font-bold text-ink">{w.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{w.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="font-display text-4xl font-extrabold text-ink">Mailbox questions</h2>
        <Faq items={FAQ} />
      </section>
      <FinalCta />
    </>
  );
}
