"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { LAUNCH_DATE } from "@/data/site";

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
    // Date undecided: digits scramble, then lock on ?? for a moment, then repeat.
    let n = 0;
    const t = setInterval(() => {
      n = (n + 1) % 60;
      if (n < 38) { setLocked(false); setVals([rnd(), rnd(), rnd(), rnd()]); }
      else { setLocked(true); setVals(["??", "??", "??", "??"]); }
    }, 75);
    return () => clearInterval(t);
  }, []);

  const word = (text: string, base: number) => (
    <span className="block whitespace-nowrap" aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: "0.5em", filter: "blur(14px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }} transition={{ duration: 1, delay: base + i * 0.06, ease: [0.22, 1, 0.36, 1] }}>{ch}</motion.span>
      ))}
    </span>
  );

  return (
    <section id="soon" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[70%] w-40 -translate-x-1/2 bg-gradient-to-b from-white/40 via-white/5 to-transparent blur-2xl" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {[60, 90, 125].map((s, i) => (
          <motion.span key={s} className="absolute rounded-full border border-white/[0.07]" style={{ width: `${s}vmin`, height: `${s}vmin`, borderStyle: i === 0 ? "dashed" : "solid" }}
            animate={{ rotate: i % 2 ? -360 : 360 }} transition={{ duration: 80 + i * 40, repeat: Infinity, ease: "linear" }}>
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 py-28 text-center">
        <h2 className="text-fade text-[clamp(3rem,13vw,9.5rem)] font-semibold leading-[0.92] tracking-tighter" aria-label="Coming soon">
          {word("Coming", 0)}{word("soon", 0.45)}
        </h2>

        <div className="mx-auto mt-14 grid max-w-xl grid-cols-4 gap-3" role="timer" aria-label="Release date to be announced">
          {vals.map((v, i) => (
            <div key={i} className="surface py-5 md:py-7">
              <p className={`text-3xl font-medium tabular-nums transition-colors duration-150 md:text-5xl ${locked ? "text-accent" : "text-white/90"}`} aria-hidden="true">{v}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">{LABELS[i]}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <Badge className="px-4 py-2 text-xs text-foreground">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>
            Release date to be announced
          </Badge>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">Something original is being built behind the frame. When the time is right, the next world will open.</p>
        </div>
      </div>
    </section>
  );
}
