import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BLOG_CATEGORIES } from "@/lib/blog";
import type { BlogPost, BlogCategory } from "@/lib/types";
import { PostCard } from "./PostCard";
import { BlogSearch } from "./BlogSearch";
import { PER_PAGE } from "./cat";

export function BlogListing({
  posts,
  page,
  total,
  active,
  base,
}: {
  posts: BlogPost[];
  page: number;
  total: number;
  active?: BlogCategory;
  base: string; // "/blog" or "/blog/category/x"
}) {
  const pages = Math.ceil(total / PER_PAGE);
  const href = (n: number) => (n === 1 ? base : `${base}/page/${n}`);
  const nums = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 2);

  return (
    <section className="mx-auto max-w-7xl px-5 pb-28">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="thin-scroll flex gap-2 overflow-x-auto pb-1">
          <Link href="/blog" className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${!active ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-line hover:ring-brand"}`}>
            All posts
          </Link>
          {BLOG_CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/blog/category/${c.slug}`}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${active === c.slug ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-line hover:ring-brand"}`}
            >
              {c.name}
            </Link>
          ))}
        </div>
        <BlogSearch />
      </div>

      {page === 1 && posts[0] && (
        <div className="mt-10">
          <PostCard post={posts[0]} featured />
        </div>
      )}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(page === 1 ? posts.slice(1) : posts).map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-1.5">
          {page > 1 && (
            <Link href={href(page - 1)} aria-label="Previous page" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-line hover:bg-brand-soft">
              <ChevronLeft className="h-4 w-4" />
            </Link>
          )}
          {nums.map((n, i) => (
            <span key={n} className="flex items-center gap-1.5">
              {i > 0 && n - nums[i - 1] > 1 && <span className="px-1 text-muted">…</span>}
              <Link
                href={href(n)}
                className={`grid h-11 min-w-11 place-items-center rounded-full px-3 text-sm font-semibold transition ${n === page ? "bg-brand text-white shadow-lg shadow-brand/30" : "ring-1 ring-line hover:bg-brand-soft"}`}
              >
                {n}
              </Link>
            </span>
          ))}
          {page < pages && (
            <Link href={href(page + 1)} aria-label="Next page" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-line hover:bg-brand-soft">
              <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </nav>
      )}
    </section>
  );
}
