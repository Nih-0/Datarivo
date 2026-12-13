import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/compare/CompareParts";
import { FinalCta } from "@/components/home/Sections";
import { AcademyGame } from "@/components/academy/AcademyGame";
import { AchievementsShelf } from "@/components/academy/AchievementsShelf";
import { PASS_MARK, TRACKS } from "@/lib/academy";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datarivo Academy — Free Cold Email Course & Certificate",
  description:
    "A free, gamified cold email course: deliverability, B2B data and outbound copywriting. Answer 10 questions per track, earn XP and get a shareable certificate.",
  alternates: { canonical: "/academy" },
};

const FAQ = [
  { q: "Is Datarivo Academy free?", a: "Yes. All three tracks and certificates are free. No account or credit card needed." },
  {
    q: "How do I earn a certificate?",
    a: `Each track has 10 multiple-choice questions. Score ${PASS_MARK}/10 or higher to pass, enter your name, and your certificate is issued instantly. You can download it as a PNG, save it as a PDF or share it on LinkedIn.`,
  },
  { q: "What do the ranks mean?", a: "Your badge reflects your score: Rookie for 7/10, Pro for 8–9/10 and Expert for a perfect 10/10. You can retry any track to improve your rank." },
  { q: "Does the timer matter?", a: "Only for bonus XP. Answer within 10 seconds for a fast bonus; there's no penalty for taking longer than 30 seconds." },
  {
    q: "How can someone check my certificate is real?",
    a: "Every certificate has a unique ID with a built-in checksum. Anyone can enter it on the verification page to confirm the course, issue date and score.",
  },
  { q: "Where are my achievements stored?", a: "In your browser. Clearing site data removes the shelf, but certificate IDs you've shared still verify." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": TRACKS.map((t) => ({
    "@type": "Course",
    "@id": `${SITE.url}/academy#${t.id}`,
    name: `${t.title} — Datarivo Academy`,
    description: `${t.tagline} You'll learn: ${t.learn.join("; ")}.`,
    url: `${SITE.url}/academy`,
    inLanguage: "en",
    isAccessibleForFree: true,
    educationalLevel: t.difficulty,
    teaches: t.learn,
    timeRequired: `PT${t.minutes}M`,
    educationalCredentialAwarded: `Datarivo Academy Certificate — ${t.title}`,
    provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD", category: "Free" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: `PT${t.minutes}M`,
    },
  })),
};

export default function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="Datarivo Academy"
        title={
          <>
            Master outbound. <span className="text-gradient">Earn the certificate.</span>
          </>
        }
        sub="Three bite-sized, game-style tracks on cold email deliverability, B2B data and outbound copywriting. Rack up XP, keep your streak alive and walk away with a verifiable certificate."
        crumbs={[{ label: "Academy" }]}
      >
        <AchievementsShelf />
      </PageHero>

      <section id="academy-game" className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-24">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">Choose your track</h2>
            <p className="mt-2 max-w-xl text-muted">
              10 questions, 30 seconds each (soft timer). +100 XP per correct answer, +50 streak bonus from 3 in a row, +25 for fast answers.
            </p>
          </div>
        </Reveal>
        <AcademyGame />
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="max-w-2xl">
            <Eyebrow>Curriculum</Eyebrow>
            <h2 className="font-display mt-5 text-4xl font-extrabold text-ink">What you&apos;ll learn</h2>
            <p className="mt-3 text-muted">Practical, current best practice from the team that verifies millions of B2B contacts every month.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {TRACKS.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.08} className="rounded-3xl bg-white p-7 ring-1 ring-line">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Track {i + 1} · {t.difficulty} · {t.minutes} min
                </p>
                <h3 className="font-display mt-3 text-2xl font-extrabold text-ink">{t.title}</h3>
                <ul className="mt-5 space-y-3">
                  {t.learn.map((l) => (
                    <li key={l} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      {l}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="font-display text-4xl font-extrabold text-ink">Academy questions</h2>
        <Faq items={FAQ} />
      </section>

      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
