import type { Metadata } from "next";
import { Target, Eye, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { StatsSection, Testimonials, FinalCta } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "About Us",
  description: "Datarivo Intelligence helps revenue teams replace guesswork with verified B2B data, research and buying signals.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Datarivo"
        title={<>We exist so your reps <span className="text-gradient">never call a dead number</span> again.</>}
        sub="Datarivo Intelligence pairs a continuously verified B2B database with a team of data researchers. The result: lists you can trust, research you can act on, and pipeline you can forecast."
        crumbs={[{ label: "About" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-24 md:grid-cols-3">
        {[
          { I: Target, t: "Mission", d: "Make accurate B2B data accessible to every revenue team — not just the ones with enterprise budgets." },
          { I: Eye, t: "Vision", d: "A world where outreach is relevant, timely and welcome because it's built on the right data." },
          { I: HeartHandshake, t: "Values", d: "Accuracy over volume. Transparency over hype. Partnership over transactions." },
        ].map(({ I, t, d }, i) => (
          <Reveal key={t} delay={i * 0.08}>
            <div className={`h-full rounded-[2rem] p-8 ${i === 1 ? "bg-ink text-white" : "bg-mist ring-1 ring-line"}`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-violet text-white"><I className="h-5 w-5" /></span>
              <p className="font-display mt-8 text-2xl font-bold">{t}</p>
              <p className={`mt-2 leading-relaxed ${i === 1 ? "text-white/60" : "text-muted"}`}>{d}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <StatsSection />
      <Testimonials />
      <FinalCta />
    </>
  );
}
