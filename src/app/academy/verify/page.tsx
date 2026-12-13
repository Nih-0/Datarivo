import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { VerifyCertificate } from "@/components/academy/VerifyCertificate";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Verify a Datarivo Academy Certificate",
  description: "Check that a Datarivo Academy certificate is genuine. Enter the certificate ID to see the course, issue date and score.",
  alternates: { canonical: "/academy/verify" },
};

export default function VerifyPage() {
  return (
    <>
      <PageHero
        center
        eyebrow="Certificate verification"
        title={
          <>
            Verify a <span className="text-gradient">Datarivo Academy</span> certificate
          </>
        }
        sub="Every certificate carries a unique, tamper-evident ID. Paste it below to confirm the course, issue date and score."
        crumbs={[{ label: "Academy", href: "/academy" }, { label: "Verify" }]}
      >
        <div className="mt-10 text-left">
          <Suspense fallback={<div className="mx-auto h-20 max-w-3xl animate-pulse rounded-3xl bg-white ring-1 ring-line" />}>
            <VerifyCertificate />
          </Suspense>
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-12 text-center text-white sm:px-14">
          <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold">Want one of your own?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/60">Three free tracks on deliverability, B2B data and outbound copy. Ten questions each, certificate on pass.</p>
            <div className="mt-7 flex justify-center">
              <Button href="/academy" variant="light">
                Start Datarivo Academy
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
