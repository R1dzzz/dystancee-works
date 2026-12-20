"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LAUNCH_DATE } from "@/data/site";
import { SplitText } from "./Reveal";

const LABELS = ["Days", "Hours", "Minutes", "Seconds"];
const pad = (n: number) => String(n).padStart(2, "0");
const rnd = () => pad(Math.floor(Math.random() * 100));

export default function ComingSoon() {
  const [vals, setVals] = useState(["00", "00", "00", "00"]);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (LAUNCH_DATE) {
      const target = new Date(LAUNCH_DATE).getTime();
      const tick = () => {
        const d = Math.max(0, target - Date.now());
        setVals([pad(Math.floor(d / 864e5)), pad(Math.floor(d / 36e5) % 24), pad(Math.floor(d / 6e4) % 60), pad(Math.floor(d / 1e3) % 60)]);
      };
      tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
    }
    // Date undecided: cinematic scramble, briefly "locking" onto ?? before scrambling again.
    let n = 0;
    const t = setInterval(() => {
      n = (n + 1) % 60;
      if (n < 38) { setLocked(false); setVals([rnd(), rnd(), rnd(), rnd()]); }
      else { setLocked(true); setVals(["??", "??", "??", "??"]); }
    }, 75);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="soon" className="section-pad flex min-h-screen items-center overflow-hidden">
      {/* rotating rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {[70, 100, 135].map((s, i) => (
          <motion.div key={s} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{ width: `${s}vmin`, height: `${s}vmin`, borderColor: i === 1 ? "rgba(124,77,255,.22)" : "rgba(212,175,55,.16)", borderStyle: i === 0 ? "dashed" : "solid" }}
            animate={{ rotate: i % 2 ? -360 : 360 }} transition={{ duration: 60 + i * 30, repeat: Infinity, ease: "linear" }}>
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_14px_#d4af37]" />
          </motion.div>
        ))}
        <div className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,.16),rgba(124,77,255,.10)_45%,transparent_70%)] blur-2xl" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="eyebrow mb-8">08 / The Next Chapter</motion.p>

        <h2 className="font-display text-[clamp(2.2rem,9vw,7.5rem)] font-bold uppercase leading-none tracking-[0.06em]">
          <span className="gold-text block"><SplitText text="COMING SOON" play={false} stagger={0.07} /></span>
        </h2>

        {/* ornament divider */}
        <motion.div initial={{ scaleX: 0, opacity: 0 }} whileInView={{ scaleX: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto my-10 flex max-w-md items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
          <span className="h-2.5 w-2.5 rotate-45 border border-gold bg-gold/30" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 1 }}
          className="mx-auto grid max-w-3xl grid-cols-4 gap-3 md:gap-6">
          {vals.map((v, i) => (
            <div key={i} className="glass relative overflow-hidden px-1 py-6 md:py-9">
              <div className="absolute inset-x-0 top-1/2 h-px bg-gold/20" />
              <p className={`relative font-display text-3xl font-bold tabular-nums transition-all duration-150 md:text-6xl ${locked ? "text-gold-light [text-shadow:0_0_24px_rgba(212,175,55,.8)]" : "text-gold-light/90"}`} aria-hidden="true">{v}</p>
              <p className="relative mt-3 font-heading text-[9px] uppercase tracking-ultra text-mist/70 md:text-[11px]">{LABELS[i]}</p>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 1.6 }} className="mt-12 flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-3 border border-gold/25 bg-void/50 px-5 py-2.5 backdrop-blur">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-gold" /></span>
            <span className="font-heading text-[11px] font-semibold uppercase tracking-ultra text-gold-light">Release date to be announced</span>
          </span>
          <p className="max-w-lg text-sm leading-relaxed text-mist">Something original is being built behind the frame. When the time is right, the next world will open.</p>
        </motion.div>
      </div>
    </section>
  );
}
