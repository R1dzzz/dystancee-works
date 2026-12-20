"use client";
import { motion } from "framer-motion";
import { PHILOSOPHY, SITE } from "@/data/site";
import Reveal from "./Reveal";

export default function Philosophy() {
  return (
    <section id="philosophy" className="section-pad overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex items-center gap-4"><span className="eyebrow">05 / Creative Philosophy</span><span className="h-px w-16 bg-gold/30" /></Reveal>
        <Reveal><h2 className="mb-16 font-display text-4xl font-bold uppercase md:text-6xl">What <span className="gold-text">Drives Us</span></h2></Reveal>

        <div className="border-t border-white/10">
          {PHILOSOPHY.map((p, i) => (
            <motion.div key={p.n} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.9, delay: i * 0.05 }}
              className="group relative grid items-baseline gap-6 border-b border-white/10 py-12 transition-colors duration-500 hover:border-gold/60 md:grid-cols-12 md:py-16">
              <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-gold/[0.07] via-violet-glow/[0.05] to-transparent transition-transform duration-700 group-hover:scale-x-100" />
              <span className="font-heading text-xs tracking-ultra text-gold/60 md:col-span-2">{p.n}</span>
              <h3 className="font-display text-4xl font-bold uppercase text-transparent transition-all duration-500 [-webkit-text-stroke:1px_rgba(243,226,169,.7)] group-hover:[-webkit-text-stroke:0] group-hover:text-gold-light md:col-span-5 md:text-6xl">{p.title}</h3>
              <p className="text-base leading-relaxed text-mist md:col-span-5 md:text-lg">{p.text}</p>
            </motion.div>
          ))}
        </div>

        <Reveal className="mt-24 text-center">
          <p className="gold-text font-display text-2xl font-semibold uppercase tracking-[0.12em] md:text-5xl">{SITE.slogan}</p>
        </Reveal>
      </div>
    </section>
  );
}
