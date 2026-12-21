"use client";
import { motion } from "framer-motion";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import Logo from "./Logo";
import WaveField from "./WaveField";

const WORDS = ["Narrative-driven games", "Open-world experiences", "Action and adventure", "Original IP", "Independent since 2021"];

export default function Hero({ ready }: { ready: boolean }) {
  const up = (d: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(10px)" },
    animate: ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : {},
    transition: { duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <WaveField />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(255,255,255,0.09),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 pb-10 pt-36 text-center">
        <motion.h1 {...up(0.1)} className="text-fade text-balance text-[clamp(2.6rem,7.5vw,5.75rem)] font-medium leading-[1.02] tracking-tight">
          Original game worlds, built by passion.
        </motion.h1>
        <motion.p {...up(0.3)} className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {SITE.name} is an independent game studio, formerly Rogue Logic Creations. We make worlds worth exploring and stories worth remembering.
        </motion.p>
        <motion.div {...up(0.5)} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" asChild><a href="#about">Meet the studio</a></Button>
          <Button size="lg" variant="outline" asChild><a href="#soon">What&apos;s coming</a></Button>
        </motion.div>

        {/* app-icon tile with light beam, as in the reference */}
        <motion.div {...up(0.75)} className="relative mt-14">
          <div className="pointer-events-none absolute left-1/2 top-full h-40 w-24 -translate-x-1/2 bg-gradient-to-b from-white/50 via-white/10 to-transparent blur-xl" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-[1.6rem] border border-white/15 bg-gradient-to-b from-white/15 to-white/[0.03] p-2 shadow-[0_20px_60px_-10px_rgba(255,255,255,0.15)] backdrop-blur animate-floaty">
            <div className="flex h-full w-full items-center justify-center rounded-[1.2rem] bg-black/80 ring-1 ring-white/10">
              <Logo className="h-14 w-14" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.4, duration: 1 }} className="relative z-10 pb-10">
        <Marquee>
          {WORDS.map((w) => (
            <span key={w} className="whitespace-nowrap text-lg font-medium tracking-tight text-white/60 md:text-2xl">{w}</span>
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
