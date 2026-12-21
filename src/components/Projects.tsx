"use client";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PROJECTS } from "@/data/site";
import Logo from "./Logo";
import SectionHead from "./SectionHead";

const FILTERS = [["all", "All"], ["development", "In development"], ["prototype", "Prototypes"], ["experimental", "Experimental"]] as const;

function Art({ i }: { i: number }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-white/[0.06] to-transparent">
      <div className="absolute inset-0 [mask-image:radial-gradient(circle,#000,transparent_72%)]"
        style={{ backgroundSize: "32px 32px", backgroundImage: "linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)", backgroundPosition: `${i * 8}px 0` }} />
      <div className="absolute left-1/2 top-1/2 aspect-square h-[72%] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-dashed border-white/15 [animation-duration:40s]" />
      <div className="absolute left-1/2 top-1/2 aspect-square h-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <Logo className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 opacity-60 transition-all duration-700 group-hover:scale-125 group-hover:opacity-100" />
      <div className="absolute inset-x-0 top-0 h-1/3 animate-scan bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
    </div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const sel = PROJECTS.find((p) => p.id === open);

  return (
    <section id="projects" className="section">
      <SectionHead badge="Selected works" title="Our creations" text="Active developments, prototypes, and experiments. Titles and media appear here as each world is ready." />
      <Tabs defaultValue="all">
        <div className="flex justify-center"><TabsList>{FILTERS.map(([k, l]) => <TabsTrigger key={k} value={k}>{l}</TabsTrigger>)}</TabsList></div>
        {FILTERS.map(([k]) => (
          <TabsContent key={k} value={k}>
            <div className="grid gap-4 md:grid-cols-2">
              {PROJECTS.filter((p) => k === "all" || p.category === k).map((p) => (
                <button key={p.id} onClick={() => setOpen(p.id)} className={`surface group overflow-hidden text-left transition-colors duration-500 hover:border-white/25 ${p.id === 0 && k === "all" ? "md:col-span-2" : ""}`}>
                  <div className={`relative border-b border-white/[0.07] ${p.id === 0 && k === "all" ? "aspect-[16/9] md:aspect-[21/8]" : "aspect-[16/9]"}`}>
                    <Art i={p.id} />
                    <Badge className="absolute left-5 top-5 bg-black/60">{p.status}</Badge>
                  </div>
                  <div className="flex items-start justify-between gap-6 p-6 md:p-7">
                    <div>
                      <p className="text-xs text-muted-foreground">{p.genre}</p>
                      <h3 className="mt-1.5 text-xl font-medium tracking-tight md:text-2xl">{p.title}</h3>
                      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">{p.text}</p>
                    </div>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" strokeWidth={1.5} />
                  </div>
                </button>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent>
          {sel && (
            <>
              <Badge>{sel.status}</Badge>
              <DialogTitle className="mt-5 text-3xl font-medium tracking-tight md:text-4xl">{sel.title}</DialogTitle>
              <DialogDescription className="mt-2 text-sm text-muted-foreground">{sel.genre}</DialogDescription>
              <div className="group my-7 aspect-video overflow-hidden rounded-xl border border-white/10"><Art i={sel.id} /></div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{sel.text}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
