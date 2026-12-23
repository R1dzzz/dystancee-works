import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NewsTabs from "@/components/NewsTabs";
import { getHeadlines } from "@/lib/feeds";
import { getPosts } from "@/lib/posts";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "News — DYSTANCEE WORKS",
  description: "Studio announcements, devlogs and game development headlines from DYSTANCEE WORKS.",
};

export default async function NewsPage() {
  const headlines = await getHeadlines();
  return (
    <div>
      <div className="grain" aria-hidden="true" />
      <Navbar ready />
      <main className="relative z-10 mx-auto min-h-screen max-w-3xl px-6 pb-28 pt-36">
        <h1 className="text-fade mb-10 text-center text-4xl font-medium tracking-tight md:text-6xl">News</h1>
        <NewsTabs posts={getPosts()} headlines={headlines} />
      </main>
      <Footer />
    </div>
  );
}
