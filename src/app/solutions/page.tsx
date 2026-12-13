import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SolutionsBento, IcpEstimator, CompareTeaser, FinalCta } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "Solutions — B2B Data, Lead Generation, Intent & Research",
  description: "B2B data, lead generation, enrichment, buying intent and custom market research for revenue teams.",
  alternates: { canonical: "/solutions" },
};

export default function Solutions() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={<>One data partner for your <span className="text-gradient">entire GTM motion</span>.</>}
        sub="From the first list to the closed deal: verified data, enrichment, intent and research — delivered by a team, not just a tool."
        crumbs={[{ label: "Solutions" }]}
      />
      <SolutionsBento />
      <IcpEstimator />
      <CompareTeaser />
      <FinalCta />
    </>
  );
}
