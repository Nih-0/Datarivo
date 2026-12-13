import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { PageHero } from "@/components/ui/PageHero";
import { BlogListing } from "@/components/blog/BlogListing";
import { PER_PAGE } from "@/components/blog/cat";

export const metadata: Metadata = {
  title: "Blog — B2B Data, Sales & GTM Insights",
  description: "Expert guides, playbooks and industry insights on B2B data, prospecting, enrichment, intent and compliance.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const all = getAllPosts();
  return (
    <>
      <PageHero
        eyebrow={`${all.length} articles`}
        title={<>Insights that drive <span className="text-gradient">smarter growth</span>.</>}
        sub="Playbooks, glossaries and industry deep-dives to help your team make the most of B2B data."
        crumbs={[{ label: "Blog" }]}
      />
      <BlogListing posts={all.slice(0, PER_PAGE)} page={1} total={all.length} base="/blog" />
    </>
  );
}
