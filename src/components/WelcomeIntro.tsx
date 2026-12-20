"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { GREETINGS, SITE } from "@/data/site";
import Logo from "./Logo";
import { SplitText } from "./Reveal";

export const WELCOME_KEY = "dw_welcomed_v1";
type Phase = "check" | "greet" | "brand" | "exit" | "gone";

/** First-time visitors get a cinematic multilingual welcome. Returning visitors skip it. */
export default function WelcomeIntro({ onReveal }: { onReveal: () => void }) {
  const [phase, setPhase] = useState<Phase>("check");
  const [i, setI] = useState(0);
  const revealed = useRef(false);

  const reveal = useCallback(() => {
    if (revealed.current) return;
    revealed.current = true;
    onReveal();
  }, [onReveal]);

  const finish = useCallback(() => {
    try { localStorage.setItem(WELCOME_KEY, "1"); } catch {}
    reveal();
    setPhase("exit");
    window.setTimeout(() => { document.body.style.overflow = ""; setPhase("gone"); }, 1500);
  }, [reveal]);

  useEffect(() => {
    let seen = false;
    try { seen = localStorage.getItem(WELCOME_KEY) === "1"; } catch {}
    const force = new URLSearchParams(window.location.search).has("welcome");
    if (seen && !force) { setPhase("gone"); reveal(); return; }
    document.body.style.overflow = "hidden";
    setPhase("greet");
    return () => { document.body.style.overflow = ""; };
  }, [reveal]);

  useEffect(() => {
    if (phase !== "greet") return;
    if (i >= GREETINGS.length - 1) {
      const t = window.setTimeout(() => setPhase("brand"), 650);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setI((n) => n + 1), i === 0 ? 1300 : 480);
    return () => window.clearTimeout(t);
  }, [phase, i]);

  useEffect(() => {
    if (phase !== "brand") return;
    const t = window.setTimeout(finish, 3200);
    return () => window.clearTimeout(t);
  }, [phase, finish]);

  if (phase === "gone") return null;
  const g = GREETINGS[i];
  const exiting = phase === "exit";

  return (
    <div id="intro-curtain" className="fixed inset-0 z-[100]" role="presentation">
      {/* curtain halves */}
      <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-void" animate={{ y: exiting ? "-101%" : 0 }} transition={{ duration: 1.25, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-void" animate={{ y: exiting ? "101%" : 0 }} transition={{ duration: 1.25, ease: [0.76, 0, 0.24, 1] }} />

      <motion.div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden" animate={{ opacity: exiting ? 0 : 1 }} transition={{ duration: 0.5 }}>
        {/* atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(124,77,255,.22),transparent_55%),radial-gradient(circle_at_50%_55%,rgba(212,175,55,.12),transparent_60%)]" />
        <motion.div className="absolute left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 opacity-30"
          style={{ background: "conic-gradient(from 0deg, transparent 0 10%, rgba(212,175,55,.35) 14%, transparent 18% 50%, rgba(124,77,255,.35) 56%, transparent 62%)" }}
          animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} />

        {phase !== "check" && (
          <>
            <AnimatePresence mode="wait">
              {phase === "greet" && (
                <motion.div key={i} className="relative px-6 text-center"
                  initial={{ opacity: 0, y: 24, filter: "blur(16px)", scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                  exit={{ opacity: 0, y: -14, filter: "blur(10px)", scale: 1.03, transition: { duration: 0.16 } }}
                  transition={{ duration: i === 0 ? 0.9 : 0.28, ease: [0.16, 1, 0.3, 1] }}>
                  <p className="gold-text font-display text-[clamp(2.4rem,9vw,6.5rem)] font-semibold leading-tight">{g.text}</p>
                  <p className="mt-4 font-heading text-[11px] uppercase tracking-ultra text-mist/70">{g.lang}</p>
                </motion.div>
              )}
              {phase === "brand" && (
                <motion.div key="brand" className="relative flex flex-col items-center px-6 text-center"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
                  <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-8 h-20 w-20 md:h-28 md:w-28">
                    <Logo glow className="h-full w-full" />
                  </motion.div>
                  <h2 className="gold-text font-display text-[clamp(1.8rem,6vw,4rem)] font-bold tracking-[0.12em]">
                    <SplitText text={SITE.name} stagger={0.055} delay={0.3} />
                  </h2>
                  <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} animate={{ opacity: 1, letterSpacing: "0.38em" }} transition={{ delay: 1.5, duration: 1.4 }}
                    className="mt-5 font-heading text-[10px] uppercase text-mist md:text-xs">
                    {SITE.tagline}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute bottom-10 left-1/2 w-40 -translate-x-1/2">
              <div className="h-px w-full bg-white/10">
                <motion.div className="h-full bg-gradient-to-r from-gold to-gold-light" initial={{ width: 0 }}
                  animate={{ width: phase === "brand" ? "100%" : `${((i + 1) / GREETINGS.length) * 92}%` }} transition={{ duration: 0.4 }} />
              </div>
            </div>
            <button onClick={finish} className="absolute bottom-8 right-6 font-heading text-[10px] uppercase tracking-ultra text-mist/60 transition-colors hover:text-gold md:right-10">
              Skip
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
}
