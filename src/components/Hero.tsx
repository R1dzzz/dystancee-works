"use client";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { SITE } from "@/data/site";
import Logo from "./Logo";
import { SplitText } from "./Reveal";

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  const lx = useTransform(sx, (v) => v * -26), ly = useTransform(sy, (v) => v * -18);
  const bx = useTransform(sx, (v) => v * 40), by = useTransform(sy, (v) => v * 24);

  useEffect(() => {
    const m = (e: PointerEvent) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
    window.addEventListener("pointermove", m, { passive: true });
    return () => window.removeEventListener("pointermove", m);
  }, [mx, my]);

  const item = (d: number) => ({
    initial: { opacity: 0, y: 30, filter: "blur(12px)" },
    animate: ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : {},
    transition: { duration: 1.1, delay: d, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section id="home" ref={ref} className="letterbox relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-20 pt-32">
      {/* god rays + beam */}
      <motion.div style={{ x: bx, y: by, scale }} className="pointer-events-none absolute inset-0">
        <motion.div className="absolute left-1/2 top-[38%] h-[150vmax] w-[150vmax] -translate-x-1/2 -translate-y-1/2 opacity-[0.22]"
          style={{ background: "conic-gradient(from 0deg, transparent 0 8%, rgba(243,226,169,.55) 11%, transparent 15% 33%, rgba(124,77,255,.5) 37%, transparent 41% 62%, rgba(212,175,55,.5) 66%, transparent 70%)", maskImage: "radial-gradient(circle, #000 0%, transparent 55%)", WebkitMaskImage: "radial-gradient(circle, #000 0%, transparent 55%)" }}
          animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: "linear" }} />
        <div className="absolute left-1/2 top-0 h-[75vh] w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-light to-transparent opacity-70 blur-[1px] animate-pulse" />
        <div className="absolute left-1/2 top-0 h-[85vh] w-[26vw] min-w-[180px] -translate-x-1/2 bg-gradient-to-b from-gold/15 via-violet-glow/10 to-transparent blur-3xl" />
      </motion.div>

      {/* architectural frame */}
      <div className="pointer-events-none absolute inset-x-6 bottom-10 top-28 hidden border border-gold/10 sm:block md:inset-x-10">
        {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "left-0 bottom-0 border-l border-b", "right-0 bottom-0 border-r border-b"].map((c) => (
          <span key={c} className={`absolute h-5 w-5 border-gold/60 ${c}`} />
        ))}
      </div>

      <motion.div style={{ y, opacity: fade }} className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        {/* logo with halo */}
        <motion.div {...item(0.1)} style={{ x: lx, y: ly }} className="relative mb-9 h-24 w-24 md:h-32 md:w-32">
          <span className="absolute inset-0 rounded-full border border-gold/30 animate-pulseRing" />
          <span className="absolute inset-0 rounded-full border border-violet-glow/30 animate-pulseRing [animation-delay:1.6s]" />
          <div className="absolute -inset-6 animate-spinSlow rounded-full border border-dashed border-gold/20" />
          <Logo glow className="relative h-full w-full animate-float" />
        </motion.div>

        <motion.div {...item(0.25)} className="mb-8 inline-flex items-center gap-3 border border-gold/20 bg-void/50 px-5 py-2 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_#d4af37]" />
          <span className="font-heading text-[10px] font-medium uppercase tracking-ultra text-gold-light md:text-xs">Est. {SITE.established} — Formerly RLC</span>
        </motion.div>

        <h1 className="font-display font-bold uppercase leading-[0.95]">
          <span className="gold-text block text-[clamp(2.8rem,12.5vw,9.5rem)] tracking-[0.04em]">
            <SplitText text="DYSTANCEE" play={ready} delay={0.5} stagger={0.07} />
          </span>
          <span className="mt-2 block text-[clamp(1.2rem,4.5vw,3.2rem)] font-medium tracking-[0.55em] text-mist">
            <SplitText text="WORKS" play={ready} delay={1.25} stagger={0.1} />
          </span>
        </h1>

        <motion.p {...item(1.6)} className="mt-9 font-display text-lg italic text-gold-light/90 md:text-2xl">{SITE.tagline}</motion.p>
        <motion.p {...item(1.8)} className="mt-6 max-w-2xl text-sm leading-relaxed text-mist md:text-lg">
          An independent game development studio crafting original worlds, cinematic stories and interactive experiences — driven by creativity, technology and imagination.
        </motion.p>
        <motion.p {...item(2)} className="mt-6 font-heading text-[11px] font-semibold uppercase tracking-ultra text-gold/70">{SITE.slogan}</motion.p>

        <motion.div {...item(2.2)} className="mt-12 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
          <a href="#about" className="btn-gold w-full sm:w-auto">Explore Our Studio</a>
          <a href="#soon" className="btn-ghost w-full sm:w-auto">What&apos;s Coming</a>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 0.7 } : {}} transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex [@media(max-height:960px)]:!hidden">
        <span className="font-heading text-[9px] uppercase tracking-ultra text-mist">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/10"><span className="absolute inset-x-0 top-0 h-1/2 animate-scan bg-gold" /></span>
      </motion.div>
    </section>
  );
}
