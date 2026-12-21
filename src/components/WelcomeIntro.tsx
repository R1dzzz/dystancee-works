"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { GREETINGS, SITE } from "@/data/site";
import Logo from "./Logo";

export const WELCOME_KEY = "dw_welcomed_session_v2";
type Phase = "check" | "greet" | "brand" | "exit" | "gone";

/** Every new visit (new tab or browser session) gets the multilingual welcome; a refresh in the same tab skips it. Use /?welcome=1 to force it. */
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
    try { sessionStorage.setItem(WELCOME_KEY, "1"); } catch {}
    reveal();
    setPhase("exit");
    window.setTimeout(() => { document.body.style.overflow = ""; setPhase("gone"); }, 1500);
  }, [reveal]);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(WELCOME_KEY) === "1"; } catch {}
    const force = new URLSearchParams(window.location.search).has("welcome");
    if (seen && !force) { setPhase("gone"); reveal(); return; }
    document.body.style.overflow = "hidden";
    setPhase("greet");
    return () => { document.body.style.overflow = ""; };
  }, [reveal]);

  useEffect(() => {
    if (phase !== "greet") return;
    if (i >= GREETINGS.length - 1) {
      const t = window.setTimeout(() => setPhase("brand"), 1000);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setI((n) => n + 1), i === 0 ? 2000 : 1250);
    return () => window.clearTimeout(t);
  }, [phase, i]);

  useEffect(() => {
    if (phase !== "brand") return;
    const t = window.setTimeout(finish, 4200);
    return () => window.clearTimeout(t);
  }, [phase, finish]);

  if (phase === "gone") return null;
  const g = GREETINGS[i];
  const exiting = phase === "exit";

  return (
    <div id="intro-curtain" className="fixed inset-0 z-[100]" role="presentation">
      {/* curtain halves */}
      <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-black" animate={{ y: exiting ? "-101%" : 0 }} transition={{ duration: 1.25, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-black" animate={{ y: exiting ? "101%" : 0 }} transition={{ duration: 1.25, ease: [0.76, 0, 0.24, 1] }} />

      <motion.div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden" animate={{ opacity: exiting ? 0 : 1 }} transition={{ duration: 0.5 }}>
        {/* atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,.08),transparent_60%)]" />
        
        {phase !== "check" && (
          <>
            <AnimatePresence mode="wait">
              {phase === "greet" && (
                <motion.div key={i} className="relative px-6 text-center"
                  initial={{ opacity: 0, y: 24, filter: "blur(16px)", scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                  exit={{ opacity: 0, y: -14, filter: "blur(10px)", scale: 1.03, transition: { duration: 0.35 } }}
                  transition={{ duration: i === 0 ? 1 : 0.65, ease: [0.16, 1, 0.3, 1] }}>
                  <p className="text-fade text-[clamp(2.4rem,9vw,6.5rem)] font-medium leading-tight tracking-tight">{g.text}</p>
                  <p className="mt-4 text-xs text-muted-foreground">{g.lang}</p>
                </motion.div>
              )}
              {phase === "brand" && (
                <motion.div key="brand" className="relative flex flex-col items-center px-6 text-center"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
                  <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-8 h-20 w-20 md:h-28 md:w-28">
                    <Logo className="h-full w-full" />
                  </motion.div>
                  <motion.h2 initial={{ opacity: 0, y: 16, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.4, duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="text-fade text-[clamp(1.8rem,6vw,4rem)] font-semibold tracking-tight">{SITE.name}</motion.h2>
                  <motion.p initial={{ opacity: 0, letterSpacing: "0.15em" }} animate={{ opacity: 1, letterSpacing: "0.02em" }} transition={{ delay: 1.4, duration: 1.2 }}
                    className="mt-4 text-sm text-muted-foreground md:text-base">
                    {SITE.tagline}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute bottom-10 left-1/2 w-40 -translate-x-1/2">
              <div className="h-px w-full bg-white/10">
                <motion.div className="h-full bg-white" initial={{ width: 0 }}
                  animate={{ width: phase === "brand" ? "100%" : `${((i + 1) / GREETINGS.length) * 92}%` }} transition={{ duration: 0.4 }} />
              </div>
            </div>
            <button onClick={finish} className="absolute bottom-8 right-6 text-xs text-muted-foreground transition-colors hover:text-foreground md:right-10">
              Skip
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
}
