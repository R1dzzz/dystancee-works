"use client";
import { ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDate } from "@/lib/date";
import type { Headline } from "@/lib/feeds";
import type { Post } from "@/lib/posts";
import PostCard from "./PostCard";

const Empty = ({ children }: { children: string }) => (
  <p className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center text-sm text-muted-foreground">{children}</p>
);

export default function NewsTabs({ posts, headlines }: { posts: Post[]; headlines: Headline[] }) {
  return (
    <Tabs defaultValue="studio" className="flex flex-col items-center">
      <TabsList aria-label="News type">
        <TabsTrigger value="studio">Studio</TabsTrigger>
        <TabsTrigger value="industry">Industry</TabsTrigger>
      </TabsList>

      <TabsContent value="studio" className="w-full space-y-4">
        {posts.length ? posts.map((p) => <PostCard key={p.slug} post={p} />) : <Empty>No studio updates yet. Check back soon.</Empty>}
      </TabsContent>

      <TabsContent value="industry" className="w-full">
        {headlines.length ? (
          <>
            <p className="mb-5 text-center text-xs text-muted-foreground">Headlines from official game engine blogs, refreshed about every hour. Each opens on the publisher&apos;s site.</p>
            <ul className="divide-y divide-white/[0.07] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
              {headlines.map((h) => (
                <li key={h.url}>
                  <a href={h.url} target="_blank" rel="noopener noreferrer" className="flex items-start justify-between gap-4 p-5 transition-colors hover:bg-white/[0.05]">
                    <span>
                      <span className="block text-sm font-medium leading-snug">{h.title}</span>
                      <span className="mt-1.5 block text-xs text-muted-foreground">{h.source}, {formatDate(h.date)}</span>
                    </span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <Empty>Industry headlines are unavailable right now.</Empty>
        )}
      </TabsContent>
    </Tabs>
  );
}
