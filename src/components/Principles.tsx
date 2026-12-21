"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { IDENTITY, MISSION, PHILOSOPHY, SITE } from "@/data/site";
import SectionHead from "./SectionHead";

export default function Principles() {
  const [hover, setHover] = useState(0);
  return (
    <section id="principles" className="section">
      <SectionHead badge="Vision and mission" title="What we stand for" text="Creativity, innovation, and quality shape every decision the studio makes." />

      <div className="grid gap-4 md:grid-cols-6">
        {/* Vision */}
        <BlurFade className="md:col-span-4">
          <div className="surface relative flex h-full min-h-[22rem] flex-col justify-between gap-8 overflow-hidden p-8 md:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/[0.04] blur-3xl" />
            <p className="text-sm text-muted-foreground">Our vision</p>
            <p className="relative text-balance text-2xl font-medium leading-[1.25] tracking-tight md:text-4xl">
              To become an independent game studio recognized for creating original, immersive, and unforgettable gaming experiences that inspire players around the world.
            </p>
            <p className="relative mt-8 text-sm text-accent">{SITE.slogan}</p>
          </div>
        </BlurFade>

        {/* Philosophy list */}
        <BlurFade delay={0.08} className="md:col-span-2">
          <div className="surface h-full p-6">
            <p className="mb-5 text-sm text-muted-foreground">Philosophy</p>
            <ul className="space-y-1" onMouseLeave={() => setHover(0)}>
              {PHILOSOPHY.map((p, i) => (
                <li key={p.title} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} className="relative rounded-xl px-4 py-3.5" tabIndex={0}>
                  {hover === i && <motion.span layoutId="phil" className="absolute inset-0 rounded-xl border border-white/15 bg-white/[0.07]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                  <div className="relative">
                    <h3 className="text-[15px] font-medium">{p.title}</h3>
                    <motion.p initial={false} animate={{ height: hover === i ? "auto" : 0, opacity: hover === i ? 1 : 0 }} transition={{ duration: 0.35 }} className="overflow-hidden text-[13px] leading-relaxed text-muted-foreground">
                      <span className="block pt-2">{p.text}</span>
                    </motion.p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </BlurFade>

        {/* Identity panel (code-block look) */}
        <BlurFade delay={0.12} className="md:col-span-2">
          <div className="surface h-full overflow-hidden">
            <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-5 py-3.5">
              <span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="ml-3 text-xs text-muted-foreground">studio.json</span>
            </div>
            <dl className="space-y-2.5 p-5 font-mono text-[12px] leading-relaxed">
              {IDENTITY.map(([k, v]) => (
                <div key={k}><dt className="text-white/35">&quot;{k.toLowerCase().replace(/ /g, "_")}&quot;:</dt><dd className="pl-4 text-white/85">&quot;{v}&quot;</dd></div>
              ))}
            </dl>
          </div>
        </BlurFade>

        {/* Mission */}
        <BlurFade delay={0.16} className="md:col-span-4">
          <div className="surface h-full p-8 md:p-10">
            <p className="mb-6 text-sm text-muted-foreground">Our mission</p>
            <ol className="divide-y divide-white/[0.07]">
              {MISSION.map((m, i) => (
                <li key={i} className="group flex items-start gap-5 py-4 first:pt-0 last:pb-0">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/30 transition-colors duration-300 group-hover:bg-accent" />
                  <p className="text-[15px] leading-relaxed text-white/75 transition-colors duration-300 group-hover:text-white">{m}</p>
                </li>
              ))}
            </ol>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
