import type { Metadata } from "next";
import { BarChart3, ShieldCheck, Inbox } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button, Eyebrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/compare/CompareParts";
import { FinalCta } from "@/components/home/Sections";
import { DmarcGenerator } from "@/components/tools/DmarcGenerator";

export const metadata: Metadata = {
  title: "Free DMARC Record Generator — Create Your DMARC TXT Record",
  description:
    "Generate a valid DMARC record in seconds. Choose your policy, reporting addresses and alignment, copy the TXT record and follow step-by-step setup for Cloudflare, GoDaddy, Namecheap and Squarespace.",
  alternates: { canonical: "/tools/dmarc-generator" },
};

const FAQ = [
  {
    q: "What is a DMARC record?",
    a: "DMARC (Domain-based Message Authentication, Reporting and Conformance) is a DNS TXT record published at _dmarc.yourdomain.com. It tells receiving mail servers what to do with messages that fail SPF and DKIM alignment, and where to send reports about them.",
  },
  {
    q: "Which DMARC policy should I start with?",
    a: "Start with p=none and an rua reporting address. Use the aggregate reports to find every legitimate service sending as your domain, fix its SPF/DKIM, then move to quarantine and finally reject over several weeks.",
  },
  {
    q: "Do I need DMARC to email prospects?",
    a: "Since 2024 Gmail and Yahoo require bulk senders to publish DMARC (at least p=none), and an enforced policy materially helps inbox placement. For any team running outbound, it's table stakes.",
  },
  {
    q: "What's the difference between relaxed and strict alignment?",
    a: "Relaxed alignment (the default) passes when the authenticated domain shares the organisational domain with the From address — mail.example.com aligns with example.com. Strict requires an exact match. Relaxed is right for most businesses.",
  },
  {
    q: "How long does a DMARC record take to work?",
    a: "Usually minutes to a few hours, depending on your DNS host and the TTL of any previous record. Aggregate reports typically begin arriving within 24–48 hours. Use our MX record checker to confirm it's live.",
  },
];

const WHY = [
  {
    icon: ShieldCheck,
    title: "Stop domain spoofing",
    body: "An enforced DMARC policy prevents attackers from sending phishing mail that appears to come from your exact domain — protecting customers and your brand.",
  },
  {
    icon: Inbox,
    title: "Land in the inbox",
    body: "Gmail, Yahoo and Microsoft weigh authentication heavily. Aligned SPF, DKIM and a DMARC policy are now baseline requirements for reliable outbound.",
  },
  {
    icon: BarChart3,
    title: "See who sends as you",
    body: "Aggregate reports reveal every service and IP sending mail for your domain, so you can authorise the legitimate ones and shut down the rest.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function DmarcGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Free tool"
        title={<>Free <span className="text-gradient">DMARC record generator</span></>}
        sub="Build a valid DMARC TXT record in seconds, with a safe rollout plan from monitoring to full enforcement and setup steps for the most common DNS hosts."
        crumbs={[{ label: "Free tools", href: "/tools" }, { label: "DMARC generator" }]}
      />

      <section className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <DmarcGenerator />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="max-w-2xl">
          <Eyebrow>Why it matters</Eyebrow>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-ink">Authentication is now a deliverability requirement</h2>
          <p className="mt-4 text-lg text-muted">DMARC ties SPF and DKIM together and tells the world how to treat mail that fails them.</p>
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
          <h2 className="font-display text-4xl font-extrabold text-ink">DMARC questions</h2>
          <p className="mt-4 text-muted">Policies, alignment and how long it takes to take effect.</p>
        </div>
        <Faq items={FAQ} />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-soft p-8 ring-1 ring-brand/10 md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">Authenticated domain? Now fill the pipeline.</h2>
            <p className="mt-3 text-muted">Pair a healthy sending domain with verified, ICP-matched contacts from Datarivo for outbound that actually gets replies.</p>
          </div>
          <Button href="/book-demo">Book a demo</Button>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
