import type { Metadata } from "next";
import { MailCheck, ShieldCheck, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button, Eyebrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/compare/CompareParts";
import { FinalCta } from "@/components/home/Sections";
import { EmailVerifier } from "@/components/tools/EmailVerifier";

export const metadata: Metadata = {
  title: "Free Email Verifier — Check if an Email Address Is Valid",
  description:
    "Verify any email address for free: syntax, live MX lookup, disposable and role-based detection, typo suggestions and a 0–100 deliverability score. Bulk-check up to 25 at once.",
  alternates: { canonical: "/tools/email-verifier" },
};

const FAQ = [
  {
    q: "How does this email verifier work?",
    a: "Each address is checked for RFC-compliant syntax, then we query the domain's MX records live over DNS-over-HTTPS. We screen it against known disposable providers, role-based prefixes (info@, sales@…), free webmail domains and common typos, then combine everything into a 0–100 score and a Valid, Risky or Invalid verdict.",
  },
  {
    q: "Is the mailbox (SMTP) check real?",
    a: "Not in this free demo. Browsers cannot open SMTP connections, so the mailbox and catch-all result is simulated from a deterministic hash of the address and clearly labelled. Datarivo's production verification runs real SMTP handshakes, catch-all detection and greylisting retries from dedicated infrastructure.",
  },
  {
    q: "What does a “Risky” result mean?",
    a: "The address is probably reachable but carries bounce or engagement risk — for example a catch-all domain, a role-based shared inbox or a likely typo. Send to risky contacts in small batches or verify them again before adding them to a sequence.",
  },
  {
    q: "Do you store the emails I check?",
    a: "No. All checks run in your browser. The only outbound request is a DNS lookup of the domain (not the full address) to Cloudflare's public resolver.",
  },
  {
    q: "How many emails can I verify for free?",
    a: "Paste up to 25 addresses at a time in bulk mode and export the results as CSV. For larger lists, Datarivo customers get verification built into every export plus a bounce-back credit guarantee.",
  },
];

const WHY = [
  {
    icon: ShieldCheck,
    title: "Protect sender reputation",
    body: "Mailbox providers start throttling domains once hard bounces climb above ~2%. Removing invalid and disposable addresses before you send keeps you out of spam folders.",
  },
  {
    icon: MailCheck,
    title: "Layered, explainable checks",
    body: "Syntax, live MX records, disposable and role screening, typo detection and a mailbox check combine into one score — with the reasons spelled out, not a black box.",
  },
  {
    icon: TrendingUp,
    title: "Cleaner data, better reply rates",
    body: "Every bounce is a wasted touch in your sequence. Verified lists mean more of your outreach reaches real decision-makers and your reporting reflects reality.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function EmailVerifierPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Free tool"
        title={<>Free <span className="text-gradient">email verifier</span></>}
        sub="Check whether an email address is deliverable before you hit send. Live MX lookup, disposable and role-based detection, typo fixes and a clear 0–100 score — single or bulk."
        crumbs={[{ label: "Free tools", href: "/tools" }, { label: "Email verifier" }]}
      />

      <section className="relative mx-auto max-w-5xl px-5">
        <Reveal>
          <EmailVerifier />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="max-w-2xl">
          <Eyebrow>Why it matters</Eyebrow>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-ink">Verify first, send second</h2>
          <p className="mt-4 text-lg text-muted">Bad addresses don&apos;t just bounce — they quietly erode the deliverability of every campaign that follows.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl bg-white p-7 ring-1 ring-line">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand"><w.icon className="h-6 w-6" /></span>
                <h3 className="font-display mt-5 text-xl font-bold text-ink">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{w.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-display text-4xl font-extrabold text-ink">Email verification questions</h2>
          <p className="mt-4 text-muted">What the checks mean and how they compare to production-grade verification.</p>
        </div>
        <Faq items={FAQ} />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-soft p-8 ring-1 ring-brand/10 md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">Need thousands of verified contacts, not 25?</h2>
            <p className="mt-3 text-muted">Datarivo lists are verified with real SMTP checks at export time and backed by our bounce-back credit guarantee.</p>
          </div>
          <Button href="/book-demo">Book a demo</Button>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
