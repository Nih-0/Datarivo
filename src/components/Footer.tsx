import Link from "next/link";
import { Logo } from "./ui/Logo";
import { SOLUTIONS, INDUSTRIES, SITE, FREE_TOOLS } from "@/lib/site";
import { NewsletterForm } from "./NewsletterForm";

const cols = [
  { title: "Solutions", links: SOLUTIONS.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` })) },
  { title: "Industries", links: INDUSTRIES.slice(0, 5).map((i) => ({ label: i.name, href: `/industries/${i.slug}` })).concat([{ label: "All industries →", href: "/industries" }]) },
  {
    title: "Free tools",
    links: [
      ...FREE_TOOLS.map((t) => ({ label: t.name, href: t.href })),
      { label: "Datarivo Academy", href: "/academy" },
      { label: "Buy mailboxes", href: "/mailboxes" },
    ],
  },
  {
    title: "Compare",
    links: [
      { label: "Datarivo vs ZoomInfo", href: "/compare/datarivo-vs-zoominfo" },
      { label: "Datarivo vs Apollo.io", href: "/compare/datarivo-vs-apollo" },
      { label: "Datarivo vs Lusha", href: "/compare/datarivo-vs-lusha" },
      { label: "ZoomInfo alternatives", href: "/compare/zoominfo-alternatives" },
      { label: "Apollo alternatives", href: "/compare/apollo-alternatives" },
      { label: "All comparisons →", href: "/compare" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "Book a demo", href: "/book-demo" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
    ],
  },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", d: "M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.5 0h4.37v1.92h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.53 1.72-2.53 3.49V22H7.72V8z" },
  { label: "X", href: "https://x.com/", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { label: "YouTube", href: "https://www.youtube.com/", d: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" },
];

export function Footer() {
  return (
    <footer className="noise relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand/30 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{SITE.description}</p>
            <p className="mt-8 text-sm font-semibold">Get the weekly GTM data brief</p>
            <NewsletterForm />
            <div className="mt-8 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-brand"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">{c.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-white/70 transition hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="font-display pointer-events-none mt-16 select-none text-center text-[18vw] font-extrabold leading-none tracking-tighter text-white/[0.04]">
          DATARIVO
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© 2026 Datarivo Intelligence. All rights reserved.</p>
          <p>Built for revenue teams that can&apos;t afford bad data.</p>
        </div>
      </div>
    </footer>
  );
}
