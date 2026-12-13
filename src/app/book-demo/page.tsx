import type { Metadata } from "next";
import { Suspense } from "react";
import { Check, Star } from "lucide-react";
import { DemoBookingFromQuery } from "@/components/DemoBookingFromQuery";
import { Eyebrow } from "@/components/ui/Button";
import { LogoMarquee } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "Book a Demo — Get 50 Free Verified Leads",
  description: "See Datarivo live: a 30-minute walkthrough of your ICP, a live list build and a free sample of 50 verified leads.",
  alternates: { canonical: "/book-demo" },
};

export default function BookDemo() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-brand/20 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Eyebrow>Book a demo</Eyebrow>
            <h1 className="font-display mt-5 text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02] text-ink">
              See your next <span className="text-gradient">1,000 leads</span> in 30 minutes.
            </h1>
            <p className="mt-6 text-lg text-muted">A data specialist will map your ICP, build a live list in front of you and send a free sample of 50 verified contacts.</p>
            <ul className="mt-8 space-y-4">
              {["Live ICP mapping with a data specialist", "Free sample of 50 verified leads", "Side-by-side accuracy test vs your current vendor", "Transparent pricing — no pressure"].map((x) => (
                <li key={x} className="flex items-center gap-3 font-medium text-ink">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white"><Check className="h-4 w-4" /></span>
                  {x}
                </li>
              ))}
            </ul>
            <figure className="mt-10 rounded-3xl bg-ink p-7 text-white">
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-3 text-white/85">&ldquo;The demo alone was worth it. In thirty minutes they pulled 3x more qualified accounts in our niche than the tool we were paying for.&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm text-white/50">Arjun Mehta · Founder & CEO, Zendex</figcaption>
            </figure>
          </div>
          <Suspense fallback={<div className="h-[560px] animate-pulse rounded-[2rem] bg-mist" />}>
            <DemoBookingFromQuery />
          </Suspense>
        </div>
      </section>
      <LogoMarquee />
    </>
  );
}
