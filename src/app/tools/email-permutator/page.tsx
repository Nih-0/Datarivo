import type { Metadata } from "next";
import { BarChart3, MailCheck, Shuffle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button, Eyebrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/compare/CompareParts";
import { FinalCta } from "@/components/home/Sections";
import { EmailPermutator } from "@/components/tools/EmailPermutator";

export const metadata: Metadata = {
  title: "Free Email Permutator — Generate Every Likely Email Format",
  description:
    "Enter a name and company domain to generate 30+ email address permutations, ranked by how common each pattern is in B2B. Copy, export to CSV or verify in one click.",
  alternates: { canonical: "/tools/email-permutator" },
};

const FAQ = [
  {
    q: "What is an email permutator?",
    a: "An email permutator takes a person's first, middle and last name plus their company domain and generates every common address format — first.last@, flast@, first@ and so on — so you can find the one that actually exists.",
  },
  {
    q: "How is the likelihood ranking calculated?",
    a: "Each pattern carries a fixed weight based on how frequently it appears across B2B company domains. first.last@ is by far the most common, followed by first@, flast@, firstlast@ and f.last@. The ranking is a prior, not a guarantee for any single company.",
  },
  {
    q: "How do I find which permutation is correct?",
    a: "Run the top candidates through an email verifier. Our free verifier checks syntax, MX records and risk signals; Datarivo's production verification adds live SMTP and catch-all detection so you only keep the address that really exists.",
  },
  {
    q: "Does it handle accents and middle names?",
    a: "Yes. Accented characters are normalised (é → e, ß → ss), names are lower-cased and stripped of spaces and punctuation, and adding a middle name or initial unlocks patterns like first.m.last@ and fmlast@.",
  },
  {
    q: "Is guessing emails compliant with GDPR and CAN-SPAM?",
    a: "Generating candidates is fine, but you still need a lawful basis and a relevant, opt-out-friendly message before emailing anyone. Datarivo data comes with source and consent metadata to make that easier.",
  },
];

const WHY = [
  {
    icon: Shuffle,
    title: "Every common format, instantly",
    body: "Up to 35 patterns from a single name — including initials, separators, reversed order and middle-name variants — deduplicated and accent-normalised.",
  },
  {
    icon: BarChart3,
    title: "Ranked by real-world frequency",
    body: "Patterns are weighted by how often they appear on B2B domains, so you test first.last@ and flast@ before the long tail instead of guessing at random.",
  },
  {
    icon: MailCheck,
    title: "Verify before you send",
    body: "Guessing is only half the job. Send the top candidates to the email verifier to drop invalid formats and protect your sender reputation.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function EmailPermutatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Free tool"
        title={<>Free <span className="text-gradient">email permutator</span></>}
        sub="Know the name and the company but not the address? Generate every likely email format in seconds, ranked by how common each pattern is in B2B."
        crumbs={[{ label: "Free tools", href: "/tools" }, { label: "Email permutator" }]}
      />

      <section className="relative mx-auto max-w-5xl px-5">
        <Reveal>
          <EmailPermutator />
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="max-w-2xl">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-ink">From a name to a shortlist of addresses</h2>
          <p className="mt-4 text-lg text-muted">Most companies standardise on one email format. The trick is testing the likely ones first.</p>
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
          <h2 className="font-display text-4xl font-extrabold text-ink">Email permutator questions</h2>
          <p className="mt-4 text-muted">How the patterns are generated, ranked and verified.</p>
        </div>
        <Faq items={FAQ} />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-soft p-8 ring-1 ring-brand/10 md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">Skip the guesswork entirely</h2>
            <p className="mt-3 text-muted">Datarivo already knows the email format for millions of companies — and verifies every contact before you export it.</p>
          </div>
          <Button href="/book-demo">Book a demo</Button>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
