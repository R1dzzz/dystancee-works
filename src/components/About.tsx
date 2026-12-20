"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { IDENTITY, SITE } from "@/data/site";
import Logo from "./Logo";
import Reveal from "./Reveal";

const STATEMENT =
  "DYSTANCEE WORKS is an independent game development studio built on passion, creativity, and the ambition to create meaningful gaming experiences.";

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(p, range, [0.14, 1]);
  return <motion.span style={{ opacity: o }} className="mr-[0.28em] inline-block">{w}</motion.span>;
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const words = STATEMENT.split(" ");

  return (
    <section id="about" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 flex items-center gap-4"><span className="eyebrow">01 / About The Studio</span><span className="h-px w-16 bg-gold/30" /></Reveal>

        <div className="grid items-start gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div ref={ref}>
              <h2 className="font-display text-3xl font-semibold leading-[1.25] text-gold-light sm:text-4xl md:text-[2.9rem]">
                {words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} range={[i / words.length * 0.9, Math.min(1, (i + 3) / words.length)]} />)}
              </h2>
            </div>
            <div className="mt-10 max-w-2xl space-y-6 text-base leading-relaxed text-mist md:text-lg">
              <Reveal as="p">Originally established in 2021 as <span className="font-medium text-gold-light">Rogue Logic Creations (RLC)</span>, the studio began as a small community-driven project before evolving into a long-term vision of becoming an independent game development studio.</Reveal>
              <Reveal as="p" delay={0.1}>{SITE.name} represents a new chapter in that journey. It is more than just a rebranding; it represents growth, ambition, and a commitment to building original intellectual properties and memorable interactive experiences.</Reveal>
              <Reveal as="p" delay={0.2} className="text-sm text-mist/70 md:text-base">The studio focuses on combining creative storytelling, immersive worlds, distinctive visual identities, and engaging gameplay into experiences that players can connect with.</Reveal>
            </div>
          </div>

          <Reveal className="lg:col-span-5" x={40} y={0}>
            <div className="glass relative overflow-hidden p-8 md:p-10">
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 opacity-[0.09]"><Logo className="h-full w-full" /></div>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <p className="eyebrow mb-8">Studio Identity</p>
              <dl className="relative space-y-0">
                {IDENTITY.map(([k, v], i) => (
                  <motion.div key={k} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.07, duration: 0.7 }}
                    className="flex items-baseline justify-between gap-6 border-b border-white/[0.06] py-3.5 last:border-0">
                    <dt className="font-heading text-[10px] uppercase tracking-ultra text-mist/60">{k}</dt>
                    <dd className="text-right font-heading text-xs font-semibold text-gold-light md:text-sm">{v}</dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
