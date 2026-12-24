import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/date";
import type { Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article id={post.slug} className="scroll-mt-28 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] text-left">
      {post.image && (
        <Image src={post.image} alt="" width={1200} height={630} sizes="(max-width: 768px) 100vw, 720px" className="h-auto w-full border-b border-white/[0.07]" />
      )}
      <div className="p-7">
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <Badge>{post.category}</Badge>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>
        <h3 className="mt-4 text-xl font-medium tracking-tight">{post.title}</h3>
        {post.body.map((p, i) => <p key={i} className="mt-3 text-sm leading-relaxed text-muted-foreground">{p}</p>)}
        {post.link && (
          <Link href={post.link} className="mt-5 inline-block text-sm font-medium underline underline-offset-4">{post.linkLabel ?? "Read more"}</Link>
        )}
      </div>
    </article>
  );
}
