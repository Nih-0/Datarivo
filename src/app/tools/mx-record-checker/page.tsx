import type { Metadata } from "next";
import { Fingerprint, Route, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button, Eyebrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/compare/CompareParts";
import { FinalCta } from "@/components/home/Sections";
import { MxChecker } from "@/components/tools/MxChecker";

export const metadata: Metadata = {
  title: "Free MX Record Checker — MX, SPF & DMARC Lookup",
  description:
    "Look up any domain's MX records, SPF and DMARC policy in real time, see which mail provider it uses and get an instant deliverability health score.",
  alternates: { canonical: "/tools/mx-record-checker" },
};

const FAQ = [
  {
    q: "What is an MX record?",
    a: "A mail exchanger (MX) record tells the internet which servers accept email for a domain, and in which order (lower priority numbers are tried first). A domain with no MX record generally cannot receive email.",
  },
  {
    q: "Why check SPF and DMARC along with MX?",
    a: "MX covers inbound routing; SPF and DMARC cover authentication of outbound mail. Together they show whether a domain can receive email and how well it is protected against spoofing — both signals matter for deliverability and data quality.",
  },
  {
    q: "How do you detect the mail provider?",
    a: "We match the MX hostnames against known patterns — for example aspmx.l.google.com means Google Workspace and *.mail.protection.outlook.com means Microsoft 365. Security gateways like Mimecast or Proofpoint are shown when they sit in front of the mailbox provider.",
  },
  {
    q: "Is this lookup live?",
    a: "Yes. Queries go from your browser to Cloudflare's public DNS-over-HTTPS resolver at the moment you click check. Recently changed records may take up to their TTL to show everywhere.",
  },
  {
    q: "What does NXDOMAIN mean?",
    a: "NXDOMAIN means the domain doesn't exist in DNS — usually a typo, an expired registration or a domain that was never set up. Any email address on it will hard-bounce.",
  },
];

const WHY = [
  {
    icon: Route,
    title: "Confirm mail actually routes",
    body: "Before you trust a list, make sure each company domain has working MX records. No MX or a null MX means every address on that domain will bounce.",
  },
  {
    icon: Fingerprint,
    title: "Know the stack you're emailing",
    body: "Google Workspace, Microsoft 365 and secure gateways like Proofpoint filter differently. Knowing the provider helps you tune volume, warm-up and content.",
  },
  {
    icon: ShieldCheck,
    title: "Audit your own authentication",
    body: "Gmail and Yahoo now require SPF, DKIM and DMARC for bulk senders. A quick check of your own domain catches gaps before they cost you inbox placement.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function MxRecordCheckerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Free tool"
        title={<>Free <span className="text-gradient">MX record checker</span></>}
        sub="Live MX, SPF and DMARC lookup for any domain — plus the mail provider behind it and a plain-English deliverability health summary."
        crumbs={[{ label: "Free tools", href: "/tools" }, { label: "MX record checker" }]}
      />

      <section className="relative mx-auto max-w-5xl px-5">
        <Reveal>
          <MxChecker />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="max-w-2xl">
          <Eyebrow>Why it matters</Eyebrow>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-ink">DNS is where deliverability starts</h2>
          <p className="mt-4 text-lg text-muted">Three records decide whether mail gets delivered and whether it can be trusted.</p>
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
          <h2 className="font-display text-4xl font-extrabold text-ink">MX record questions</h2>
          <p className="mt-4 text-muted">MX, SPF, DMARC and what the results mean for your outreach.</p>
        </div>
        <Faq items={FAQ} />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-soft p-8 ring-1 ring-brand/10 md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">Every Datarivo contact is domain-checked</h2>
            <p className="mt-3 text-muted">We validate MX, catch-all status and mailbox existence before a record ever reaches your CRM.</p>
          </div>
          <Button href="/book-demo">Book a demo</Button>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
