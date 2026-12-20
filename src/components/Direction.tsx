"use client";
import { motion } from "framer-motion";
import type { MouseEvent } from "react";
import { DIRECTION } from "@/data/site";
import Reveal from "./Reveal";

const ICONS = [
  <path key="a" d="M5 4h11a3 3 0 0 1 3 3v13l-4-3H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z M8 9h7 M8 13h4" />,
  <path key="b" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18" />,
  <path key="c" d="M14 3l7 7-4 1-6 6-4-4 6-6 1-4Z M7 17l-4 4" />,
  <path key="d" d="M12 2l2.6 6.4L21 9.3l-5 4.4 1.6 6.6L12 16.8 6.4 20.3 8 13.7 3 9.3l6.4-.9L12 2Z" />,
];

function spot(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export default function Direction() {
  return (
    <section id="direction" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-6 flex items-center gap-4"><span className="eyebrow">03 / Creative Direction</span><span className="h-px w-16 bg-gold/30" /></Reveal>
        <Reveal><h2 className="max-w-4xl font-display text-4xl font-bold uppercase leading-tight md:text-6xl">Games that are not simply played, but <span className="gold-text">experienced and remembered.</span></h2></Reveal>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIRECTION.map((d, i) => (
            <motion.article key={d.title} onMouseMove={spot}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className="glass group relative min-h-[320px] overflow-hidden p-8">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(320px circle at var(--x,50%) var(--y,50%), rgba(212,175,55,.16), rgba(124,77,255,.08) 45%, transparent 70%)" }} />
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
                className="relative h-11 w-11 text-gold transition-transform duration-700 group-hover:rotate-[10deg] group-hover:scale-110">{ICONS[i]}</svg>
              <span className="absolute right-6 top-6 font-display text-5xl font-bold text-white/[0.04]">0{i + 1}</span>
              <h3 className="relative mt-16 font-display text-xl font-semibold text-gold-light">{d.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-mist">{d.text}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-gold to-violet-glow transition-all duration-700 group-hover:w-full" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
