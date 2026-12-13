import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts } from "@/lib/blog";
import { PageHero } from "@/components/ui/PageHero";
import { BlogListing } from "@/components/blog/BlogListing";
import { PER_PAGE } from "@/components/blog/cat";

// Every path is prebuilt by generateStaticParams; skip instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  const pages = Math.ceil(getAllPosts().length / PER_PAGE);
  return Array.from({ length: pages - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export async function generateMetadata({ params }: PageProps<"/blog/page/[n]">): Promise<Metadata> {
  const { n } = await params;
  return { title: `Blog — Page ${n}`, alternates: { canonical: `/blog/page/${n}` } };
}

export default async function BlogPage({ params }: PageProps<"/blog/page/[n]">) {
  const page = Number((await params).n);
  const all = getAllPosts();
  const posts = all.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  if (!posts.length || page < 2) notFound();
  return (
    <>
      <PageHero eyebrow={`Page ${page}`} title={<>The Datarivo <span className="text-gradient">blog</span></>} crumbs={[{ label: "Blog", href: "/blog" }, { label: `Page ${page}` }]} />
      <BlogListing posts={posts} page={page} total={all.length} base="/blog" />
    </>
  );
}
