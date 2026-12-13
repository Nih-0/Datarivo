import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_CATEGORIES, getPostsByCategory } from "@/lib/blog";
import { PageHero } from "@/components/ui/PageHero";
import { BlogListing } from "@/components/blog/BlogListing";
import { PER_PAGE } from "@/components/blog/cat";

// Every path is prebuilt by generateStaticParams; skip instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return BLOG_CATEGORIES.flatMap((c) => {
    const pages = Math.ceil(getPostsByCategory(c.slug).length / PER_PAGE);
    return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ cat: c.slug, n: String(i + 2) }));
  });
}

export async function generateMetadata({ params }: PageProps<"/blog/category/[cat]/page/[n]">): Promise<Metadata> {
  const { cat, n } = await params;
  const c = BLOG_CATEGORIES.find((x) => x.slug === cat);
  return c ? { title: `${c.name} Articles — Page ${n}`, alternates: { canonical: `/blog/category/${cat}/page/${n}` } } : {};
}

export default async function CategoryPaged({ params }: PageProps<"/blog/category/[cat]/page/[n]">) {
  const { cat, n } = await params;
  const c = BLOG_CATEGORIES.find((x) => x.slug === cat);
  if (!c) notFound();
  const page = Number(n);
  const all = getPostsByCategory(c.slug);
  const posts = all.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  if (!posts.length || page < 2) notFound();
  return (
    <>
      <PageHero eyebrow={`Page ${page}`} title={<>{c.name}</>} sub={c.description} crumbs={[{ label: "Blog", href: "/blog" }, { label: c.name, href: `/blog/category/${c.slug}` }, { label: `Page ${page}` }]} />
      <BlogListing posts={posts} page={page} total={all.length} active={c.slug} base={`/blog/category/${c.slug}`} />
    </>
  );
}
