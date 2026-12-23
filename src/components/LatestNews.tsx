import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Post } from "@/lib/posts";
import PostCard from "./PostCard";
import SectionHead from "./SectionHead";

/** Three newest studio posts. Hidden until there is something published. */
export default function LatestNews({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  return (
    <section id="news" className="relative z-10 px-6 py-28">
      <div className="mx-auto max-w-3xl text-center">
        <SectionHead badge="News" title="Latest from the studio" />
        <div className="space-y-4">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        <Button className="mt-10" asChild><Link href="/news">All news</Link></Button>
      </div>
    </section>
  );
}
