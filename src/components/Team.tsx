"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Crown } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Badge } from "@/components/ui/badge";
import { TEAM } from "@/data/site";
import SectionHead from "./SectionHead";

function Tilt({ children, className = "", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 140, damping: 18 }), sy = useSpring(py, { stiffness: 140, damping: 18 });
  const rx = useTransform(sy, [0, 1], [max, -max]);
  const ry = useTransform(sx, [0, 1], [-max, max]);
  const bg = useTransform([sx, sy], ([x, y]: number[]) => `radial-gradient(380px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.07), transparent 65%)`);
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height);
  };
  return (
    <motion.div onMouseMove={move} onMouseLeave={() => { px.set(0.5); py.set(0.5); }} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }} className={`relative ${className}`}>
      <motion.div className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]" style={{ background: bg }} />
      {children}
    </motion.div>
  );
}

function Monogram({ text, size }: { text: string; size: "lg" | "md" }) {
  const s = size === "lg" ? "h-32 w-32 text-5xl md:h-44 md:w-44 md:text-6xl" : "h-20 w-20 text-2xl";
  return (
    <div className={`relative flex shrink-0 items-center justify-center rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-white/15 to-white/[0.02] font-medium tracking-tight shadow-[inset_0_1px_0_rgba(255,255,255,.15)] ${s}`}>
      <span className="text-fade">{text}</span>
      {size === "lg" && <span className="absolute -inset-3 rounded-[2.1rem] border border-dashed border-white/10" />}
    </div>
  );
}

export default function Team() {
  const f = TEAM.founder;
  return (
    <section id="team" className="section">
      <SectionHead badge="The team" title="People behind the vision" text="The three people behind Rogue Logic Creations, now building DYSTANCEE WORKS." />

      <BlurFade>
        <Tilt max={3} className="mb-4">
          <div className="surface relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-white/[0.07] to-transparent p-8 md:p-12">
            <BorderBeam />
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative z-10 flex flex-col items-center gap-10 text-center md:flex-row md:text-left">
              <Monogram text={f.initials} size="lg" />
              <div className="flex-1">
                <Badge className="border-accent/40 bg-accent/10 text-accent"><Crown className="h-3.5 w-3.5" strokeWidth={1.75} />Founder</Badge>
                <h3 className="mt-5 text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">Farid Alfiyansah</h3>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{f.note}</p>
              </div>
            </div>
          </div>
        </Tilt>
      </BlurFade>

      <div className="grid gap-4 md:grid-cols-2">
        {TEAM.cofounders.map((c, i) => (
          <BlurFade key={c.name} delay={0.1 + i * 0.1}>
            <Tilt className="h-full">
              <div className="surface relative h-full overflow-hidden p-7 transition-colors duration-500 hover:border-white/25">
                <div className="relative z-10 flex items-center gap-6">
                  <Monogram text={c.initials} size="md" />
                  <div>
                    <Badge>{c.role}</Badge>
                    <h3 className="mt-3 text-2xl font-medium tracking-tight">{c.name}</h3>
                  </div>
                </div>
                <p className="relative z-10 mt-6 text-[14px] leading-relaxed text-muted-foreground">{c.note}</p>
              </div>
            </Tilt>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
