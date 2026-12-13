import type { Metadata } from "next";
import { getAllComparisons, COMPETITORS, COMPARISON_DISCLAIMER } from "@/lib/competitors";
import { PageHero } from "@/components/ui/PageHero";
import { CompareHub } from "@/components/compare/CompareHub";
import { FinalCta } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "Compare B2B Data Providers — Datarivo vs ZoomInfo, Apollo, Lusha & more",
  description:
    "Fair, side-by-side comparisons of 23 B2B data and sales-intelligence vendors: features, data coverage, pricing models and the best alternatives for every tool.",
  alternates: { canonical: "/compare" },
};

export default function CompareIndex() {
  const pages = getAllComparisons().map((p) => ({
    slug: p.slug,
    kind: p.kind,
    h1: p.h1,
    keyword: p.keyword,
    a: p.a.slug,
    b: p.b?.slug,
  }));
  const vendors = COMPETITORS.map((c) => ({ slug: c.slug, name: c.name.replace(/\s*\(.*\)\s*$/, ""), category: c.category }));
  return (
    <>
      <PageHero
        eyebrow={`${pages.length} comparisons`}
        title={
          <>
            Compare B2B data providers, <span className="text-gradient">honestly</span>.
          </>
        }
        sub="Side-by-side breakdowns of features, coverage, pricing models and best-fit use cases across 23 sales-intelligence and data vendors — including us."
        crumbs={[{ label: "Compare" }]}
      />
      <CompareHub pages={pages} vendors={vendors} />
      <p className="mx-auto max-w-7xl px-5 pb-20 text-xs leading-relaxed text-muted">{COMPARISON_DISCLAIMER}</p>
      <FinalCta />
    </>
  );
}
