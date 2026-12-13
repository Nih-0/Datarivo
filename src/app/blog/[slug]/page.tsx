import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Lightbulb, AlertTriangle, Info, Check } from "lucide-react";
import { getAllPosts, getPost, getRelatedPosts } from "@/lib/blog";
import type { BlogBlock, BlogPost } from "@/lib/types";
import { Cover } from "@/components/blog/Cover";
import { PostCard, fmtDate } from "@/components/blog/PostCard";
import { catName } from "@/components/blog/cat";
import { ArticleChrome } from "@/components/blog/ArticleChrome";
import { Faq } from "@/components/compare/CompareParts";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/site";

// Every path is prebuilt by generateStaticParams; skip instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    keywords: p.tags,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date, authors: [p.author.name] },
  };
}

function Block({ b }: { b: BlogBlock }) {
  switch (b.type) {
    case "h2":
      return <h2 id={b.id}>{b.text}</h2>;
    case "h3":
      return <h3>{b.text}</h3>;
    case "p":
      return <p>{b.text}</p>;
    case "ul":
      return <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "ol":
      return <ol>{b.items.map((i) => <li key={i}>{i}</li>)}</ol>;
    case "quote":
      return (
        <blockquote className="my-8 border-l-4 border-brand bg-brand-soft/50 py-5 pl-6 pr-5 font-display text-xl font-semibold leading-snug text-ink">
          “{b.text}”{b.cite && <cite className="mt-2 block font-sans text-sm font-normal not-italic text-muted">— {b.cite}</cite>}
        </blockquote>
      );
    case "callout": {
      const tone = b.tone ?? "info";
      const I = tone === "tip" ? Lightbulb : tone === "warning" ? AlertTriangle : Info;
      const c = tone === "tip" ? "bg-emerald-50 ring-emerald-200 text-emerald-700" : tone === "warning" ? "bg-amber-50 ring-amber-200 text-amber-700" : "bg-brand-soft/60 ring-brand/20 text-brand";
      return (
        <div className={`my-8 rounded-2xl p-6 ring-1 ${c}`}>
          <p className="flex items-center gap-2 font-semibold"><I className="h-5 w-5" /> {b.title}</p>
          <p className="!my-2 !text-[1rem] !text-ink/80">{b.text}</p>
        </div>
      );
    }
    case "stat":
      return (
        <div className="my-8 grid gap-3 sm:grid-cols-3">
          {b.items.map((s) => (
            <div key={s.label} className="rounded-2xl bg-ink p-5 text-white">
              <p className="font-display text-3xl font-extrabold text-brand-3">{s.value}</p>
              <p className="mt-1 text-sm text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="my-8 overflow-x-auto rounded-2xl ring-1 ring-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-mist">
              <tr>{b.head.map((h) => <th key={h} className="px-4 py-3 font-semibold text-ink">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t border-line">
                  {r.map((c, j) => <td key={j} className={`px-4 py-3 ${j === 0 ? "font-medium text-ink" : "text-muted"}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function jsonLd(p: BlogPost) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      datePublished: p.date,
      author: { "@type": "Person", name: p.author.name },
      publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/logo-trim.png` } },
      mainEntityOfPage: `${SITE.url}/blog/${p.slug}`,
      keywords: p.tags.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const toc = p.body.filter((b): b is Extract<BlogBlock, { type: "h2" }> => b.type === "h2");
  const related = getRelatedPosts(p, 3);

  return (
    <>
      <ArticleChrome />
      <header className="relative overflow-hidden pb-12 pt-36 sm:pt-40">
        <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-1 text-sm text-muted">
            <Link href="/blog" className="hover:text-brand">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/blog/category/${p.category}`} className="hover:text-brand">{catName(p.category)}</Link>
          </nav>
          <h1 className="font-display mt-6 text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.06] text-ink">{p.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">{p.excerpt}</p>
          <div className="mt-8 flex items-center justify-center gap-3 text-sm">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-xs font-bold text-white">{p.author.initials}</span>
            <span className="text-left">
              <span className="block font-semibold text-ink">{p.author.name}</span>
              <span className="block text-muted">{p.author.role} · {fmtDate(p.date)} · {p.readMinutes} min read</span>
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5">
        <Cover post={p} big className="aspect-[21/9] rounded-[2rem]" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_260px]">
        <article className="prose-article min-w-0 max-w-3xl">
          <div className="not-prose mb-10 rounded-3xl bg-mist p-7 ring-1 ring-line">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Key takeaways</p>
            <ul className="!my-3 !pl-0">
              {p.takeaways.map((t) => (
                <li key={t} className="!pl-0 before:!hidden">
                  <span className="flex gap-2.5 text-[1rem]"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" /> {t}</span>
                </li>
              ))}
            </ul>
          </div>
          {p.body.map((b, i) => <Block key={i} b={b} />)}

          <div className="my-14 overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-10">
            <p className="font-display text-2xl font-bold sm:text-3xl">Put this into practice with verified data.</p>
            <p className="!text-white/60">Get a free sample of 50 verified leads matched to your ICP.</p>
            <Button href="/book-demo?sample=1" variant="light" className="mt-2">Get free sample</Button>
          </div>

          <h2 id="faq">Frequently asked questions</h2>
          <div className="not-prose">
            <Faq items={p.faq} />
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-muted ring-1 ring-line">#{t}</span>
            ))}
          </div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">On this page</p>
            <nav className="toc mt-4 space-y-1 border-l border-line">
              {[...toc, { id: "faq", text: "FAQ" }].map((h) => (
                <a key={h.id} href={`#${h.id}`} data-toc={h.id} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition hover:text-ink">
                  {h.text}
                </a>
              ))}
            </nav>
            <div className="mt-8 rounded-3xl bg-gradient-to-br from-brand to-violet p-6 text-white">
              <p className="font-display text-lg font-bold leading-snug">Stop guessing. Start reaching the right buyers.</p>
              <Link href="/book-demo" className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">Book a demo</Link>
            </div>
          </div>
        </aside>
      </div>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="font-display text-3xl font-extrabold text-ink">Keep reading</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((r) => <PostCard key={r.slug} post={r} />)}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)) }} />
    </>
  );
}
