"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { TEAM } from "@/data/site";
import Reveal from "./Reveal";

function Tilt({ children, className = "", max = 8, glow = "rgba(212,175,55,.18)" }: { children: ReactNode; className?: string; max?: number; glow?: string }) {
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 150, damping: 18 }), sy = useSpring(py, { stiffness: 150, damping: 18 });
  const rx = useTransform(sy, [0, 1], [max, -max]);
  const ry = useTransform(sx, [0, 1], [-max, max]);
  const bg = useTransform([sx, sy], ([x, y]: number[]) => `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, ${glow}, transparent 65%)`);

  const move = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { px.set(0.5); py.set(0.5); };

  return (
    <motion.div onMouseMove={move} onMouseLeave={leave} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }} className={`relative ${className}`}>
      <motion.div className="pointer-events-none absolute inset-0 z-0" style={{ background: bg }} />
      {children}
    </motion.div>
  );
}

function Monogram({ text, big = false }: { text: string; big?: boolean }) {
  const s = big ? "h-36 w-36 md:h-52 md:w-52" : "h-24 w-24";
  return (
    <div className={`relative flex shrink-0 items-center justify-center ${s}`}>
      <span className="absolute inset-0 animate-spinSlow rounded-full border border-dashed border-gold/40" />
      <span className="absolute inset-3 rounded-full border border-gold/20" />
      {big && <span className="absolute -inset-4 animate-pulseRing rounded-full border border-gold/30" />}
      <span className="absolute inset-5 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(243,226,169,.25),rgba(124,77,255,.18)_60%,rgba(6,4,11,.6))]" />
      <span className={`gold-text relative font-display font-bold ${big ? "text-5xl md:text-7xl" : "text-3xl"}`}>{text}</span>
    </div>
  );
}

export default function Team() {
  const f = TEAM.founder;
  return (
    <section id="team" className="section-pad overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[50vh] w-[70vw] -translate-x-1/2 rounded-full bg-gold/[0.05] blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-6 flex items-center gap-4"><span className="eyebrow">07 / The Team</span><span className="h-px w-16 bg-gold/30" /></Reveal>
        <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal><h2 className="font-display text-4xl font-bold uppercase md:text-6xl">People Behind<br /><span className="gold-text">The Vision</span></h2></Reveal>
          <Reveal delay={0.1}><p className="max-w-md text-sm leading-relaxed text-mist">The three people behind the birth of Rogue Logic Creations (RLC), now evolved into <span className="text-gold-light">DYSTANCEE WORKS</span>.</p></Reveal>
        </div>

        {/* FOUNDER — hero card */}
        <Reveal>
          <Tilt max={4} className="mb-6">
            <div className="relative overflow-hidden rounded-sm bg-gradient-to-br from-[#1a0f33]/90 via-obsidian/95 to-[#2a1d07]/80 p-8 shadow-[0_0_80px_-20px_rgba(212,175,55,.35)] backdrop-blur-xl md:p-14">
              <span className="conic-border rounded-sm" />
              <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
              <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundSize: "44px 44px", backgroundImage: "linear-gradient(rgba(212,175,55,1) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,1) 1px,transparent 1px)" }} />
              <div className="relative z-10 flex flex-col items-center gap-10 text-center md:flex-row md:text-left">
                <Monogram text={f.initials} big />
                <div className="flex-1">
                  <div className="mb-5 inline-flex items-center gap-3 border border-gold/50 bg-gold/10 px-4 py-1.5">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="currentColor"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8Z" /></svg>
                    <span className="font-heading text-[11px] font-bold uppercase tracking-ultra text-gold-light">Founder</span>
                  </div>
                  <h3 className="gold-text font-display text-4xl font-bold uppercase leading-[1.05] md:text-7xl">Farid<br />Alfiyansah</h3>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-mist md:text-base">{f.note}</p>
                  <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
                    <span className="h-px w-14 bg-gradient-to-r from-gold to-transparent" />
                    <span className="font-heading text-[10px] uppercase tracking-ultra text-gold/70">Founder of DYSTANCEE WORKS</span>
                  </div>
                </div>
              </div>
            </div>
          </Tilt>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {TEAM.cofounders.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.12}>
              <Tilt glow="rgba(160,120,255,.2)" className="h-full">
                <div className="glass group relative h-full overflow-hidden p-8 transition-colors duration-500 hover:border-gold/60 md:p-10">
                  <span className="absolute right-0 top-0 h-16 w-16 border-r border-t border-gold/30 transition-all duration-500 group-hover:h-24 group-hover:w-24 group-hover:border-gold" />
                  <div className="relative z-10 flex items-center gap-7">
                    <Monogram text={c.initials} />
                    <div>
                      <p className="mb-3 inline-block border border-gold/30 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-ultra text-gold-light">{c.role}</p>
                      <h3 className="font-display text-2xl font-bold uppercase leading-tight text-white transition-colors group-hover:text-gold-light md:text-3xl">{c.name}</h3>
                    </div>
                  </div>
                  <p className="relative z-10 mt-7 text-sm leading-relaxed text-mist">{c.note}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
