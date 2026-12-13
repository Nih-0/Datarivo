import type { Metadata } from "next";
import { Mail, MessageSquare, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to a Datarivo data specialist about verified B2B data, custom lists or market research.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let&apos;s build your <span className="text-gradient">next list</span> together.</>} sub="Tell us what you're working on. A data specialist replies within one business day." crumbs={[{ label: "Contact" }]} />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          {[
            { I: Mail, t: "Email", d: SITE.email },
            { I: MessageSquare, t: "Live chat", d: "Click the chat bubble — Rivo answers instantly." },
            { I: Clock, t: "Response time", d: "Under 1 business day, usually within hours." },
          ].map(({ I, t, d }) => (
            <div key={t} className="flex gap-4 rounded-3xl bg-mist p-6 ring-1 ring-line">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand text-white"><I className="h-5 w-5" /></span>
              <div>
                <p className="font-semibold text-ink">{t}</p>
                <p className="text-muted">{d}</p>
              </div>
            </div>
          ))}
        </div>
        <ContactForm />
      </section>
    </>
  );
}
