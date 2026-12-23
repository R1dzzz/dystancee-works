import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/date";
import type { Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article id={post.slug} className="scroll-mt-28 rounded-3xl border border-white/10 bg-white/[0.03] p-7 text-left">
      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        <Badge>{post.category}</Badge>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      <h3 className="mt-4 text-xl font-medium tracking-tight">{post.title}</h3>
      {post.body.map((p, i) => <p key={i} className="mt-3 text-sm leading-relaxed text-muted-foreground">{p}</p>)}
    </article>
  );
}
