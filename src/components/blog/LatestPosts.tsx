import { getAllPosts } from "@/lib/blog";
import { PostCard } from "./PostCard";
import { Button, Eyebrow } from "../ui/Button";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";

export function LatestPosts() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <section className="bg-mist py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <Eyebrow>Blog</Eyebrow>
            <h2 className="font-display mt-5 max-w-2xl text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.03] text-ink">
              Insights that drive <span className="text-gradient">smarter growth</span>.
            </h2>
          </Reveal>
          <Button href="/blog" variant="ghost">
            Read all {getAllPosts().length} articles
          </Button>
        </div>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <StaggerItem key={p.slug}>
              <PostCard post={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
