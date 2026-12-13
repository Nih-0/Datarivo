import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PricingTable } from "@/components/PricingTable";
import { Faq } from "@/components/compare/CompareParts";
import { CompareTeaser, FinalCta } from "@/components/home/Sections";   

export const metadata: Metadata = {
  title: "Pricing — Flexible Monthly Plans for B2B Data",
  description: "Simple, flexible plans for verified B2B data, enrichment and intent. Monthly or annual, with a bounce-back credit guarantee.",
  alternates: { canonical: "/pricing" },
};

const FAQ = [
  { q: "Do you offer monthly plans?", a: "Yes. Starter and Growth are available month-to-month. Annual billing gives you two months free." },
  { q: "What counts as a credit?", a: "One credit unlocks one verified contact (email + available phone). Company-only records and re-exports of contacts you already own are free." },
  { q: "What happens if an email bounces?", a: "Hard bounces on contacts exported in the last 30 days are credited back automatically under our bounce-back guarantee." },
  { q: "Can you build a custom list instead?", a: "Absolutely. Custom list builds and market research projects are scoped per project — talk to us and we'll quote within 24 hours." },
  { q: "Is there a free trial?", a: "Every new team can request a free sample of 50 verified leads matched to their ICP before buying." },
];

export default function Pricing() {
  return (
    <>
      <PageHero
        center
        eyebrow="Pricing"
        title={<>Pay for <span className="text-gradient">verified data</span>, not shelfware.</>}
        sub="Transparent plans that scale with your pipeline. Every plan includes verified emails and our bounce-back credit guarantee."
        crumbs={[{ label: "Pricing" }]}
      />
      <PricingTable />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="font-display text-4xl font-extrabold text-ink">Pricing questions</h2>
        <Faq items={FAQ} />
      </section>
      <CompareTeaser />
      <FinalCta />
    </>
  );
}
