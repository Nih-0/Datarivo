import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Eyebrow } from "./Button";
import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  sub,
  crumbs,
  children,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  center?: boolean;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 -top-20 h-[28rem] w-[28rem] rounded-full bg-brand/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[24rem] w-[24rem] rounded-full bg-cyan/15 blur-[120px]" />
      <div className={`relative mx-auto max-w-7xl px-5 ${center ? "text-center" : ""}`}>
        {crumbs && (
          <nav aria-label="Breadcrumb" className={`mb-6 flex flex-wrap items-center gap-1 text-sm text-muted ${center ? "justify-center" : ""}`}>
            <Link href="/" className="hover:text-brand">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5" />
                {c.href ? <Link href={c.href} className="hover:text-brand">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <Reveal>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className={`font-display mt-5 text-[clamp(2.4rem,5.5vw,4.6rem)] font-extrabold leading-[1.02] text-ink ${center ? "mx-auto max-w-4xl" : "max-w-4xl"}`}>
            {title}
          </h1>
          {sub && <p className={`mt-6 text-lg leading-relaxed text-muted ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{sub}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
