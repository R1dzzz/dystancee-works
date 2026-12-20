"use client";
import { motion } from "framer-motion";
import { PERSONALITY } from "@/data/site";

export default function Marquee() {
  const row = [...PERSONALITY, ...PERSONALITY];
  return (
    <div className="relative z-10 overflow-hidden border-y border-gold/10 bg-void/40 py-6 backdrop-blur-sm" aria-hidden="true">
      <motion.div className="flex w-max gap-10" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 38, repeat: Infinity, ease: "linear" }}>
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-3xl font-semibold uppercase tracking-[0.2em] md:text-5xl">
            <span className={i % 2 ? "gold-text" : "text-transparent [-webkit-text-stroke:1px_rgba(212,175,55,.45)]"}>{w}</span>
            <span className="text-gold/60">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
