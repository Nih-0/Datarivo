import { BLOG_CATEGORIES } from "@/lib/blog";
import type { BlogCategory } from "@/lib/types";

export const catName = (c: BlogCategory) => BLOG_CATEGORIES.find((x) => x.slug === c)?.name ?? c;
export const PER_PAGE = 24;
