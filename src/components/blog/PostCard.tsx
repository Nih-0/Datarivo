import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import { Cover } from "./Cover";
import { catName } from "./cat";

export function fmtDate(d: string) {
  return new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });
}

export function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(74,44,245,0.55)] hover:ring-brand/30 ${
        featured ? "lg:flex-row" : ""
      }`}
    >
      <Cover post={post} className={featured ? "aspect-[16/10] lg:aspect-auto lg:w-1/2" : "aspect-[16/9]"} />
      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-10" : ""}`}>
        <span className="w-fit rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">{catName(post.category)}</span>
        <h3 className={`font-display mt-4 font-bold leading-snug text-ink transition-colors group-hover:text-brand ${featured ? "text-3xl" : "text-lg"}`}>{post.title}</h3>
        <p className={`mt-2 line-clamp-2 text-sm leading-relaxed text-muted ${featured ? "lg:line-clamp-3 lg:text-base" : ""}`}>{post.excerpt}</p>
        <div className="mt-auto flex items-center gap-3 pt-5 text-xs text-muted">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-[10px] font-bold text-white">{post.author.initials}</span>
          <span className="font-medium text-ink">{post.author.name}</span>
          <span>·</span>
          <span>{fmtDate(post.date)}</span>
          <span>·</span>
          <span>{post.readMinutes} min</span>
        </div>
      </div>
    </Link>
  );
}
