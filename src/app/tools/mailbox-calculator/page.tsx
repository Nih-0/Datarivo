import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/compare/CompareParts";
import { FinalCta } from "@/components/home/Sections";
import { MailboxCalculator } from "@/components/tools/MailboxCalculator";

export const metadata: Metadata = {
  title: "Cold Email Sending Capacity & Warm-Up Calculator",
  description:
    "Work out how many mailboxes and domains you need for your daily cold email volume, how long warm-up takes, and what the infrastructure will cost — with a week-by-week ramp-up plan.",
  alternates: { canonical: "/tools/mailbox-calculator" },
};

const FAQ = [
  { q: "How many cold emails can one mailbox send per day?", a: "As a conservative rule of thumb: about 30 per day for Google Workspace, 25 for Microsoft 365 and 40 for a private SMTP server, once the mailbox is fully warmed. Keep total volume, including warm-up, under 50 per mailbox per day." },
  { q: "How long does it take to warm up a new mailbox?", a: "Plan for at least two weeks of warm-up only, then a gradual ramp. Most mailboxes reach full cold volume after roughly three months; on a brand-new domain it can take a little longer." },
  { q: "Why only three mailboxes per domain?", a: "Spreading volume across more domains limits the damage if one domain picks up a reputation problem and keeps per-domain volume well inside what inbox providers consider normal." },
  { q: "Should I keep warm-up running after reaching full volume?", a: "Yes. A light maintenance warm-up (around 10 emails per day) keeps engagement signals healthy and helps mailboxes recover from the occasional bad batch." },
  { q: "Can I skip the ramp-up?", a: "Not safely on fresh mailboxes. You can shorten it by buying mailboxes that have already been warmed for 21 days on our network — they're delivered ready to start a controlled ramp." },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function MailboxCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero
        center
        eyebrow="Free tool"
        title={<>Cold email <span className="text-gradient">sending capacity</span> & warm-up calculator.</>}
        sub="Enter your daily target and current setup. Get the mailboxes, domains, ramp-up timeline and monthly cost you need to send safely."
        crumbs={[{ label: "Tools" }, { label: "Mailbox calculator" }]}
      >
        <div className="mt-8 flex justify-center">
          <Button href="#how-we-calculate" variant="ghost" size="sm">
            See our assumptions
          </Button>
        </div>
      </PageHero>
      <MailboxCalculator />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="font-display text-4xl font-extrabold text-ink">Sending capacity questions</h2>
        <Faq items={FAQ} />
      </section>
      <FinalCta />
    </>
  );
}
