import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { IndustriesGrid, IcpEstimator, FinalCta } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "Industry B2B Databases",
  description: "Verified company and contact lists for 12+ industries, from healthcare and finance to construction and oil & gas.",
  alternates: { canonical: "/industries" },
};

export default function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={<>Vertical data, <span className="text-gradient">built by specialists</span>.</>}
        sub="Every industry buys differently. Our databases are structured around the titles, signals and segments that matter in each vertical."
        crumbs={[{ label: "Industries" }]}
      />
      <IndustriesGrid />
      <IcpEstimator />
      <FinalCta />
    </>
  );
}
