"use client";
import { motion } from "framer-motion";
import { MISSION, SITE } from "@/data/site";
import Reveal from "./Reveal";

export default function Vision() {
  return (
    <section id="vision" className="section-pad overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-glow/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal className="mb-14 flex items-center gap-4"><span className="eyebrow">02 / Vision &amp; Mission</span><span className="h-px w-16 bg-gold/30" /></Reveal>

        <Reveal>
          <p className="eyebrow mb-6 !text-violet-glow/90 [color:#b49cff]">Our Vision</p>
          <blockquote className="font-display text-3xl font-medium leading-[1.2] text-white sm:text-4xl md:text-6xl">
            To become an independent game studio recognized for creating{" "}
            <span className="gold-text">original, immersive, and unforgettable</span> gaming experiences that inspire players around the world.
          </blockquote>
        </Reveal>

        <div className="mt-24 grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><p className="eyebrow">Our Mission</p>
            <p className="mt-5 font-display text-2xl text-gold-light">{SITE.slogan}</p></Reveal>
          <ol className="lg:col-span-8">
            {MISSION.map((m, i) => (
              <motion.li key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.9, delay: i * 0.05 }}
                className="group relative flex gap-6 border-t border-white/10 py-7 transition-colors hover:border-gold/50 md:gap-10">
                <span className="absolute left-0 top-0 h-px w-0 bg-gradient-to-r from-gold to-transparent transition-all duration-700 group-hover:w-full" />
                <span className="font-heading text-xs font-semibold tracking-ultra text-gold/60">0{i + 1}</span>
                <p className="text-base leading-relaxed text-mist transition-colors group-hover:text-white md:text-xl">{m}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
