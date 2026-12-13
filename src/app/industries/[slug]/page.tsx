import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, BadgeCheck, ArrowUpRight } from "lucide-react";
import { INDUSTRIES, SOLUTIONS } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Testimonials, FinalCta } from "@/components/home/Sections";

// Every path is prebuilt by generateStaticParams; skip instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const i = INDUSTRIES.find((x) => x.slug === slug);
  return i
    ? {
        title: `${i.name} B2B Data & Email Lists`,
        description: `Verified ${i.name.toLowerCase()} company and contact data: ${i.companies} companies and ${i.contacts} decision-makers, with direct dials, firmographics and intent.`,
        alternates: { canonical: `/industries/${i.slug}` },
      }
    : {};
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((x) => x.slug === slug);
  if (!ind) notFound();
  const fields = ["Company name & domain", "Industry & SIC/NAICS", "Employee & revenue range", "HQ & branch locations", "Verified business email", "Direct dial & mobile", "Job title & seniority", "LinkedIn profile", "Technologies used", "Funding & growth signals"];

  return (
    <>
      <PageHero
        eyebrow={`${ind.name} database`}
        title={<>{ind.name} B2B data that <span className="text-gradient">gets replies</span>.</>}
        sub={`Reach ${ind.short.toLowerCase()} with verified contacts, firmographics and buying signals — ready for your CRM in 48 hours.`}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.name }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={`/book-demo?industry=${ind.slug}`} size="lg">Get {ind.name.toLowerCase()} leads</Button>
          <Button href="/book-demo?sample=1" size="lg" variant="ghost">Free sample</Button>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [ind.companies, "Companies"],
            [ind.contacts, "Decision-makers"],
            ["98%", "Email accuracy"],
          ].map(([v, l], k) => (
            <Reveal key={l} delay={k * 0.08}>
              <div className={`rounded-3xl p-8 ${k === 0 ? "bg-ink text-white" : "bg-mist text-ink ring-1 ring-line"}`}>
                <p className="font-display text-5xl font-extrabold">{v}</p>
                <p className={`mt-2 ${k === 0 ? "text-white/60" : "text-muted"}`}>{l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.05] text-ink">Decision-makers you can reach</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {ind.titles.map((t) => (
              <div key={t} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-cyan text-xs font-bold text-white">
                  {t.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </span>
                <span className="font-semibold text-ink">{t}</span>
                <BadgeCheck className="ml-auto h-5 w-5 text-emerald-500" />
              </div>
            ))}
          </div>
          <h3 className="font-display mt-12 text-2xl font-bold text-ink">Top use cases</h3>
          <ul className="mt-5 space-y-3">
            {ind.useCases.map((u) => (
              <li key={u} className="flex gap-3 text-lg text-ink/80">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white"><Check className="h-3.5 w-3.5" /></span>
                {u}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-[2rem] bg-ink p-8 text-white">
            <p className="flex items-center gap-2 font-display text-xl font-bold">
              <Icon name={ind.icon} className="h-5 w-5 text-brand-3" /> Data fields included
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {fields.map((f) => (
                <li key={f} className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm ring-1 ring-white/10">
                  <Check className="h-4 w-4 text-lime" /> {f}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/50">Delivered as CSV/XLSX, CRM sync or API. GDPR & CCPA-aware sourcing.</p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {SOLUTIONS.slice(0, 4).map((s) => (
              <Link key={s.slug} href={`/solutions/${s.slug}`} className="group flex items-center justify-between rounded-2xl bg-mist px-4 py-3.5 text-sm font-semibold text-ink ring-1 ring-line hover:ring-brand">
                {s.name} <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-brand" />
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-8">
        <h2 className="font-display text-2xl font-bold text-ink">More industries</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {INDUSTRIES.filter((x) => x.slug !== ind.slug).map((x) => (
            <Link key={x.slug} href={`/industries/${x.slug}`} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-line hover:bg-brand hover:text-white">
              <Icon name={x.icon} className="h-4 w-4" /> {x.name}
            </Link>
          ))}
        </div>
      </section>
      <Testimonials />
      <FinalCta />
    </>
  );
}
