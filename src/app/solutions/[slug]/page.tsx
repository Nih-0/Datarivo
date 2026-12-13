import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowUpRight } from "lucide-react";
import { SOLUTIONS, INDUSTRIES } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { StatsSection, ProcessPinned, Testimonials, FinalCta } from "@/components/home/Sections";

// Every path is prebuilt by generateStaticParams; skip instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = SOLUTIONS.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.blurb, alternates: { canonical: `/solutions/${s.slug}` } } : {};
}

const HOW = [
  { t: "Share your ICP", d: "Tell us industries, regions, company size, titles and the signals that matter. A data specialist turns it into a precise brief." },
  { t: "We build & verify", d: "Records are sourced, matched and verified with a multi-step waterfall plus human review on every custom build." },
  { t: "Activate anywhere", d: "Receive CRM-ready CSV/XLSX, sync to Salesforce or HubSpot, or pull records programmatically via API." },
];

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = SOLUTIONS.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = SOLUTIONS.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero eyebrow={s.name} title={s.hero} sub={s.blurb} crumbs={[{ label: "Solutions", href: "/solutions" }, { label: s.name }]}>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/book-demo" size="lg">Book a demo</Button>
          <Button href="/book-demo?sample=1" size="lg" variant="ghost">Get a free sample</Button>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.points.map((p, i) => (
            <StaggerItem key={p}>
              <div className="h-full rounded-3xl bg-white p-7 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[0_25px_50px_-25px_rgba(74,44,245,0.5)]">
                <span className="font-display text-5xl font-extrabold text-brand/15">0{i + 1}</span>
                <p className="mt-6 flex items-start gap-2 font-semibold text-ink">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" /> {p}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.05] text-ink">
              How <span className="text-gradient">{s.name.toLowerCase()}</span> works with Datarivo
            </h2>
            <p className="mt-5 text-lg text-muted">A done-with-you process: our data team does the heavy lifting, you get clean records ready for outreach.</p>
          </Reveal>
          <div className="space-y-4">
            {HOW.map((h, i) => (
              <Reveal key={h.t} delay={i * 0.08}>
                <div className="flex gap-5 rounded-3xl bg-white p-7 ring-1 ring-line">
                  <span className="font-display grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-lg font-bold text-white">{i + 1}</span>
                  <div>
                    <p className="font-display text-xl font-bold text-ink">{h.t}</p>
                    <p className="mt-1.5 text-muted">{h.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <ProcessPinned />

      <section className="mx-auto max-w-7xl px-5 py-24">
        <h2 className="font-display text-3xl font-extrabold text-ink">Popular industries for {s.name.toLowerCase()}</h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {INDUSTRIES.map((x) => (
            <Link key={x.slug} href={`/industries/${x.slug}`} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink ring-1 ring-line transition hover:bg-brand hover:text-white">
              <Icon name={x.icon} className="h-4 w-4" /> {x.name}
            </Link>
          ))}
        </div>
        <h2 className="font-display mt-16 text-3xl font-extrabold text-ink">Explore other solutions</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {others.map((o) => (
            <Link key={o.slug} href={`/solutions/${o.slug}`} className="group rounded-3xl bg-mist p-6 ring-1 ring-line transition hover:bg-ink hover:text-white">
              <Icon name={o.icon} className="h-6 w-6 text-brand group-hover:text-brand-3" />
              <p className="mt-6 flex items-center justify-between font-semibold">
                {o.name} <ArrowUpRight className="h-4 w-4 opacity-50" />
              </p>
            </Link>
          ))}
        </div>
      </section>
      <Testimonials />
      <FinalCta />
    </>
  );
}
