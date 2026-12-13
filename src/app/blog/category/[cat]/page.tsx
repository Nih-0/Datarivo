import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_CATEGORIES, getPostsByCategory } from "@/lib/blog";
import { PageHero } from "@/components/ui/PageHero";
import { BlogListing } from "@/components/blog/BlogListing";
import { PER_PAGE } from "@/components/blog/cat";

// Every path is prebuilt by generateStaticParams; skip instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ cat: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/category/[cat]">): Promise<Metadata> {
  const { cat } = await params;
  const c = BLOG_CATEGORIES.find((x) => x.slug === cat);
  return c ? { title: `${c.name} Articles`, description: c.description, alternates: { canonical: `/blog/category/${c.slug}` } } : {};
}

export default async function CategoryPage({ params }: PageProps<"/blog/category/[cat]">) {
  const { cat } = await params;
  const c = BLOG_CATEGORIES.find((x) => x.slug === cat);
  if (!c) notFound();
  const all = getPostsByCategory(c.slug);
  return (
    <>
      <PageHero eyebrow={`${all.length} articles`} title={<>{c.name}</>} sub={c.description} crumbs={[{ label: "Blog", href: "/blog" }, { label: c.name }]} />
      <BlogListing posts={all.slice(0, PER_PAGE)} page={1} total={all.length} active={c.slug} base={`/blog/category/${c.slug}`} />
    </>
  );
}
