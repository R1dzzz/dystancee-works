"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PROJECTS } from "@/data/site";
import Logo from "./Logo";
import Reveal from "./Reveal";

const FILTERS = [
  ["all", "All"], ["development", "In Development"], ["prototype", "Prototypes"], ["experimental", "Experimental"],
] as const;

function Art({ i }: { i: number }) {
  const g = [
    "linear-gradient(135deg,#1b0f33,#0a0712 55%,#2a1a05)",
    "linear-gradient(225deg,#0a0712,#24124a 60%,#1a1204)",
    "linear-gradient(315deg,#2a1a05,#0a0712 50%,#1b0f33)",
  ][i % 3];
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: g }}>
      <div className="absolute inset-0 opacity-60 [mask-image:radial-gradient(circle,#000,transparent_75%)]"
        style={{ backgroundSize: "36px 36px", backgroundImage: "linear-gradient(rgba(212,175,55,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.12) 1px,transparent 1px)" }} />
      <div className="absolute left-1/2 top-1/2 h-[70%] aspect-square -translate-x-1/2 -translate-y-1/2 animate-spinSlow rounded-full border border-dashed border-gold/25" />
      <div className="absolute left-1/2 top-1/2 h-[45%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-glow/30" />
      <Logo className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 opacity-40 transition-all duration-700 group-hover:scale-125 group-hover:opacity-90" />
      <div className="absolute inset-x-0 h-1/3 animate-scan bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<string>("all");
  const [openId, setOpenId] = useState<number | null>(null);
  const open = PROJECTS.find((p) => p.id === openId);
  const list = PROJECTS.filter((p) => filter === "all" || p.category === filter);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <section id="projects" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <div className="mb-6 flex items-center gap-4"><span className="eyebrow">04 / Selected Works</span><span className="h-px w-16 bg-gold/30" /></div>
            <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Our <span className="gold-text">Creations</span></h2>
          </Reveal>
          <Reveal delay={0.1}><p className="max-w-md text-sm leading-relaxed text-mist">A living archive of active developments, prototypes and experiments. Official titles and media are revealed as each world becomes ready.</p></Reveal>
        </div>

        <Reveal className="mb-12 flex flex-wrap gap-3">
          {FILTERS.map(([k, l]) => (
            <button key={k} onClick={() => setFilter(k)}
              className={`border px-5 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-cinematic transition-all ${filter === k ? "border-gold bg-gold text-void" : "border-gold/20 text-mist hover:border-gold hover:text-gold-light"}`}>{l}</button>
          ))}
        </Reveal>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article key={p.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5 }}
                onClick={() => setOpenId(p.id)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setOpenId(p.id)}
                className={`glass group cursor-pointer overflow-hidden transition-colors duration-500 hover:border-gold/60 ${p.id === 0 ? "md:col-span-2" : ""}`}>
                <div className={`relative border-b border-gold/10 ${p.id === 0 ? "aspect-[16/9] md:aspect-[21/8]" : "aspect-[16/9]"}`}>
                  <Art i={p.id} />
                  <span className="absolute left-5 top-5 border border-gold/30 bg-void/80 px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-cinematic text-gold-light">{p.status}</span>
                  <span className="absolute bottom-5 right-6 font-display text-3xl font-bold text-white/10 md:text-5xl">{p.code}</span>
                </div>
                <div className="flex flex-col justify-between gap-5 p-7 md:p-9 md:flex-row md:items-center">
                  <div>
                    <p className="mb-2 font-heading text-[10px] uppercase tracking-ultra text-mist/60">{p.genre}</p>
                    <h3 className="font-display text-2xl font-semibold text-gold-light transition-colors group-hover:text-white md:text-3xl">{p.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">{p.text}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 font-heading text-xs font-semibold uppercase tracking-cinematic text-gold">
                    Details <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpenId(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-void/85 p-6 backdrop-blur-xl" role="dialog" aria-modal="true" aria-labelledby="pm-title">
            <motion.div onClick={(e) => e.stopPropagation()} initial={{ y: 50, scale: 0.94, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 30, scale: 0.96, opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass relative w-full max-w-3xl overflow-hidden bg-obsidian/90 p-8 md:p-12">
              <button onClick={() => setOpenId(null)} aria-label="Close" className="absolute right-5 top-5 p-2 text-mist transition-colors hover:text-gold">✕</button>
              <span className="mb-5 inline-block border border-gold/30 px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-cinematic text-gold-light">{open.status}</span>
              <h3 id="pm-title" className="gold-text font-display text-3xl font-bold uppercase md:text-5xl">{open.title}</h3>
              <p className="mt-3 font-heading text-xs uppercase tracking-ultra text-mist/70">{open.genre}</p>
              <div className="my-8 aspect-video overflow-hidden border border-gold/15"><Art i={open.id} /></div>
              <p className="leading-relaxed text-mist">{open.text}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
