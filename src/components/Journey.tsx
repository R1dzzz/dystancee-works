"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { JOURNEY } from "@/data/site";
import Reveal from "./Reveal";

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section id="journey" className="section-pad">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-20 text-center">
          <span className="eyebrow">06 / Our Journey</span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase md:text-6xl">From <span className="gold-text">RLC</span> to Dystancee</h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-mist md:text-base">Two names, one continuous creative journey. The evolution of our identity reflects our growing ambition.</p>
        </Reveal>

        <div ref={ref} className="relative pl-8 md:pl-0">
          <div className="absolute bottom-0 left-2 top-0 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2">
            <motion.div style={{ scaleY: h }} className="h-full w-full origin-top bg-gradient-to-b from-violet-glow via-gold to-gold-light shadow-[0_0_14px_#d4af37]" />
          </div>
          {JOURNEY.map((m, i) => (
            <div key={m.title} className="relative mb-24 grid gap-6 last:mb-0 md:grid-cols-2 md:gap-20">
              <span className="absolute -left-[31px] top-2 md:left-1/2 md:-translate-x-1/2">
                <span className="relative block h-3.5 w-3.5 rotate-45 border border-gold bg-void">
                  <span className="absolute inset-0.5 bg-gold" />
                  <span className="absolute -inset-2 animate-pulseRing border border-gold/40" />
                </span>
              </span>
              <Reveal x={i % 2 ? 40 : -40} y={0} className={`md:pr-4 ${i % 2 ? "md:order-2 md:pl-4" : "md:text-right"}`}>
                <span className="font-heading text-xs font-bold uppercase tracking-ultra text-gold">{m.when}</span>
                <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white md:text-4xl">{m.title}</h3>
              </Reveal>
              <Reveal x={i % 2 ? -40 : 40} y={0} delay={0.1} className={i % 2 ? "md:order-1 md:text-right" : ""}>
                <p className="text-sm leading-relaxed text-mist md:text-base">{m.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
