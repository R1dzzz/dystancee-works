import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TOOLS } from "@/data/site";

export const metadata: Metadata = {
  title: "Tools — DYSTANCEE WORKS",
  description: "Apps and utilities built by DYSTANCEE WORKS, ready to use.",
};

export default function ToolsPage() {
  return (
    <div>
      <div className="grain" aria-hidden="true" />
      <Navbar ready />
      <main className="relative z-10 mx-auto min-h-screen max-w-3xl px-6 pb-28 pt-36">
        <h1 className="text-fade text-center text-4xl font-medium tracking-tight md:text-6xl">Tools</h1>
        <p className="mx-auto mb-10 mt-4 max-w-md text-center text-sm leading-relaxed text-muted-foreground">Apps and utilities we have built, ready to use.</p>
        <div className="space-y-6">
          {TOOLS.map((t) => (
            <article key={t.name} className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
              <a href={t.href} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden border-b border-white/[0.07]">
                <Image src={t.image} alt={`${t.name} start screen`} width={1280} height={800} priority sizes="(max-width: 768px) 100vw, 720px"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
              </a>
              <div className="p-7">
                <div className="flex flex-wrap gap-2">{t.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}</div>
                <h2 className="mt-4 text-2xl font-medium tracking-tight">{t.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                <Button className="mt-6" asChild>
                  <a href={t.href} target="_blank" rel="noopener noreferrer">{t.action}<ArrowUpRight className="ml-1.5 h-4 w-4" aria-hidden="true" /></a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
