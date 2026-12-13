import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, AlertCircle, Trophy } from "lucide-react";
import {
  getAllComparisons, getComparison, verdictFor, faqFor, getAlternativesFor, FEATURE_LABELS, SCORE_LABELS,
  COMPARISON_DISCLAIMER, DATARIVO, type ComparisonPage,
} from "@/lib/competitors";
import type { Competitor, FeatureKey } from "@/lib/types";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { VendorBadge, SupportMark, ScoreBars, Faq } from "@/components/compare/CompareParts";
import { FinalCta } from "@/components/home/Sections";

// Every path is prebuilt by generateStaticParams; skip instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return getAllComparisons().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/compare/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getComparison(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/compare/${p.slug}` },
    keywords: [p.keyword],
  };
}

const short = (c: Competitor) => c.name.replace(/\s*\(.*\)\s*$/, "");
const avg = (c: Competitor) => Object.values(c.scores).reduce((a, b) => a + b, 0) / 6;

function Overview({ c }: { c: Competitor }) {
  return (
    <div className="flex h-full flex-col rounded-3xl bg-white p-7 ring-1 ring-line">
      <div className="flex items-center gap-4">
        <VendorBadge c={c} />
        <div>
          <p className="font-display text-2xl font-bold text-ink">{short(c)}</p>
          <p className="text-sm text-muted">{c.category}</p>
        </div>
      </div>
      <p className="mt-5 text-[15px] leading-relaxed text-ink/80">{c.tagline}</p>
      <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
        {c.founded && (
          <div>
            <dt className="text-muted">Founded</dt>
            <dd className="font-semibold text-ink">{c.founded}</dd>
          </div>
        )}
        {c.hq && (
          <div>
            <dt className="text-muted">Headquarters</dt>
            <dd className="font-semibold text-ink">{c.hq}</dd>
          </div>
        )}
        <div className="col-span-2">
          <dt className="text-muted">Pricing model</dt>
          <dd className="font-semibold text-ink">{c.pricingModel}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-muted">Best for</dt>
          <dd className="font-semibold text-ink">{c.bestFor}</dd>
        </div>
      </dl>
      <div className="mt-6 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Strengths</p>
          <ul className="mt-3 space-y-2">
            {c.strengths.map((s) => (
              <li key={s} className="flex gap-2 text-sm text-ink/80">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">Considerations</p>
          <ul className="mt-3 space-y-2">
            {c.limitations.map((s) => (
              <li key={s} className="flex gap-2 text-sm text-ink/80">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function VsLayout({ p }: { p: ComparisonPage }) {
  const a = p.a;
  const b = p.b!;
  const v = verdictFor(a, b);
  const winner = avg(a) >= avg(b) ? a : b;
  const related = getAllComparisons()
    .filter((x) => x.slug !== p.slug && (x.a.slug === b.slug || x.b?.slug === b.slug || x.a.slug === a.slug || x.b?.slug === a.slug))
    .slice(0, 9);

  return (
    <>
      {/* VS banner */}
      <section className="mx-auto -mt-4 max-w-7xl px-5">
        <Reveal>
          <div className="noise relative grid items-center gap-6 overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:grid-cols-[1fr_auto_1fr] sm:p-12">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/40 blur-[100px]" />
            {[a, b].map((c, i) => (
              <div key={c.slug} className={`relative flex items-center gap-4 ${i === 1 ? "sm:flex-row-reverse sm:text-right" : ""}`}>
                <VendorBadge c={c} size={72} />
                <div>
                  <p className="font-display text-3xl font-extrabold">{short(c)}</p>
                  <p className="text-sm text-white/60">{c.category}</p>
                  <p className="mt-1 text-sm">
                    Avg. score <b className="text-brand-3">{avg(c).toFixed(1)}</b>/5
                  </p>
                </div>
              </div>
            ))}
            <span className="font-display relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-xl font-extrabold text-ink sm:order-none sm:col-start-2 sm:row-start-1">
              VS
            </span>
          </div>
        </Reveal>
      </section>

      {/* Verdict */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="rounded-3xl bg-brand-soft/60 p-8 ring-1 ring-brand/10">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand">
              <Trophy className="h-4 w-4" /> Quick verdict
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink">{v.summary}</p>
            <p className="mt-4 text-sm text-muted">
              Highest overall editorial score: <b className="text-ink">{short(winner)}</b>
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-white p-8 ring-1 ring-line">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Editorial scores</p>
            <div className="mt-3 flex gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5"><span className="h-2 w-5 rounded-full bg-brand" />{short(a)}</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-5 rounded-full bg-ink-3" />{short(b)}</span>
            </div>
            <div className="mt-6">
              <ScoreBars a={a} b={b} labels={SCORE_LABELS} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature table */}
      <section className="mx-auto max-w-7xl px-5">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">Feature-by-feature comparison</h2>
          <div className="mt-8 overflow-hidden rounded-3xl bg-white ring-1 ring-line">
            <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-2 bg-mist px-6 py-4 text-sm font-semibold">
              <span className="text-muted">Feature</span>
              <span className="text-brand">{short(a)}</span>
              <span className="text-ink">{short(b)}</span>
            </div>
            {(Object.keys(FEATURE_LABELS) as FeatureKey[]).map((k) => (
              <div key={k} className="grid grid-cols-[1.6fr_1fr_1fr] items-center gap-2 border-t border-line px-6 py-3.5 transition hover:bg-mist/60">
                <span className="text-[15px] text-ink">{FEATURE_LABELS[k]}</span>
                <SupportMark v={a.features[k]} />
                <SupportMark v={b.features[k]} />
              </div>
            ))}
            <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-2 border-t border-line px-6 py-4 text-sm">
              <span className="font-medium text-ink">Pricing model</span>
              <span className="text-muted">{a.pricingModel}</span>
              <span className="text-muted">{b.pricingModel}</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Overviews */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          {short(a)} and {short(b)} at a glance
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full"><Overview c={a} /></Reveal>
          <Reveal delay={0.1} className="h-full"><Overview c={b} /></Reveal>
        </div>
      </section>

      {/* Choose */}
      <section className="mx-auto max-w-7xl px-5">
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            [a, v.chooseA],
            [b, v.chooseB],
          ].map(([c, pts]) => (
            <Reveal key={(c as Competitor).slug} className="rounded-3xl bg-ink p-8 text-white">
              <p className="font-display text-2xl font-bold">Choose {short(c as Competitor)} if…</p>
              <ul className="mt-5 space-y-3">
                {(pts as string[]).map((x) => (
                  <li key={x} className="flex gap-3 text-white/80">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand"><Check className="h-3 w-3" /></span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <FaqAndRelated p={p} related={related} />
    </>
  );
}

function AlternativesLayout({ p }: { p: ComparisonPage }) {
  const alts = getAlternativesFor(p.a, 9);
  return (
    <>
      <section className="mx-auto max-w-7xl px-5">
        <Reveal className="rounded-3xl bg-brand-soft/60 p-8 ring-1 ring-brand/10">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">Why teams look for {short(p.a)} alternatives</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {p.a.limitations.map((l) => (
              <li key={l} className="flex gap-2 text-ink/80">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {l}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl space-y-6 px-5 py-16">
        {alts.map((c, i) => {
          const vsSlug =
            c.slug === "datarivo"
              ? `datarivo-vs-${p.a.slug}`
              : getAllComparisons().find(
                  (x) => x.kind === "vs-pair" && ((x.a.slug === p.a.slug && x.b?.slug === c.slug) || (x.a.slug === c.slug && x.b?.slug === p.a.slug)),
                )?.slug;
          return (
            <Reveal key={c.slug}>
              <article className={`grid gap-8 rounded-[2rem] p-8 ring-1 lg:grid-cols-[1.3fr_1fr] ${i === 0 ? "bg-ink text-white ring-ink" : "bg-white ring-line"}`}>
                <div>
                  <div className="flex items-center gap-4">
                    <span className={`font-display text-5xl font-extrabold ${i === 0 ? "text-white/15" : "text-ink/10"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <VendorBadge c={c} />
                    <div>
                      <h2 className="font-display text-2xl font-bold">{short(c)}</h2>
                      <p className={`text-sm ${i === 0 ? "text-white/60" : "text-muted"}`}>{c.category}</p>
                    </div>
                    {i === 0 && <span className="ml-auto rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">Editor&apos;s pick</span>}
                  </div>
                  <p className={`mt-5 leading-relaxed ${i === 0 ? "text-white/80" : "text-ink/80"}`}>{c.tagline}</p>
                  <p className={`mt-3 text-sm ${i === 0 ? "text-white/60" : "text-muted"}`}>
                    <b className={i === 0 ? "text-white" : "text-ink"}>Best for:</b> {c.bestFor}
                  </p>
                  <p className={`mt-1 text-sm ${i === 0 ? "text-white/60" : "text-muted"}`}>
                    <b className={i === 0 ? "text-white" : "text-ink"}>Pricing:</b> {c.pricingModel}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {c.strengths.slice(0, 3).map((s) => (
                      <li key={s} className="flex gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {s}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/compare/${vsSlug}`} className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${i === 0 ? "text-brand-3" : "text-brand"}`}>
                    {short(c)} vs {short(p.a)} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className={`rounded-2xl p-6 ${i === 0 ? "bg-white" : "bg-mist"}`}>
                  <ScoreBars a={c} labels={SCORE_LABELS} />
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>
      <FaqAndRelated
        p={p}
        related={getAllComparisons().filter((x) => x.kind === "alternatives" && x.slug !== p.slug).slice(0, 9)}
      />
    </>
  );
}

function FaqAndRelated({ p, related }: { p: ComparisonPage; related: ComparisonPage[] }) {
  const faq = faqFor(p);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">Frequently asked questions</h2>
          <p className="mt-4 text-muted">Still deciding? A Datarivo data specialist can benchmark a sample of your ICP against your current vendor.</p>
          <Button href="/book-demo" className="mt-6">Run a free data test</Button>
        </div>
        <Faq items={faq} />
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <h2 className="font-display text-2xl font-bold text-ink">Related comparisons</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <Link key={r.slug} href={`/compare/${r.slug}`} className="group flex items-center justify-between rounded-2xl bg-white px-5 py-4 ring-1 ring-line transition hover:ring-brand/40">
              <span className="font-medium text-ink group-hover:text-brand">{r.h1}</span>
              <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-brand" />
            </Link>
          ))}
        </div>
        <p className="mt-10 rounded-2xl bg-mist p-5 text-xs leading-relaxed text-muted">{COMPARISON_DISCLAIMER}</p>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

export default async function ComparePage({ params }: PageProps<"/compare/[slug]">) {
  const { slug } = await params;
  const p = getComparison(slug);
  if (!p) notFound();
  const eyebrow = p.kind === "alternatives" ? "Alternatives" : p.kind === "vs-datarivo" ? "Head-to-head" : "Vendor comparison";
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={
          p.kind === "alternatives" ? (
            <>
              The best <span className="text-gradient">{short(p.a)} alternatives</span> in 2026
            </>
          ) : (
            <>
              {short(p.a)} <span className="text-gradient">vs</span> {short(p.b!)}
            </>
          )
        }
        sub={p.description}
        crumbs={[{ label: "Compare", href: "/compare" }, { label: p.h1 }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/book-demo">Try {DATARIVO.name} free</Button>
          <Button href="/compare" variant="ghost" arrow={false}>
            All comparisons
          </Button>
        </div>
      </PageHero>
      {p.kind === "alternatives" ? <AlternativesLayout p={p} /> : <VsLayout p={p} />}
      <FinalCta />
    </>
  );
}
