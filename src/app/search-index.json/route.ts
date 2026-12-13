import { getAllPosts } from "@/lib/blog";

export async function GET() {
  return Response.json(getAllPosts().map((p) => ({ s: p.slug, t: p.title, c: p.category })));
}
