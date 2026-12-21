"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { JOURNEY } from "@/data/site";
import SectionHead from "./SectionHead";

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const w = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section id="journey" className="section">
      <SectionHead badge="Our journey" title="From RLC to DYSTANCEE" text="Two names, one continuous creative journey." />
      <div ref={ref} className="relative">
        <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/10 md:block">
          <motion.div style={{ scaleX: w }} className="h-full origin-left bg-gradient-to-r from-white/70 to-accent" />
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {JOURNEY.map((m, i) => (
            <BlurFade key={m.title} delay={i * 0.1}>
              <div className="relative md:pt-10">
                <span className="absolute left-0 top-0 hidden h-3.5 w-3.5 rounded-full border border-white/40 bg-black md:block"><span className="absolute inset-[3px] rounded-full bg-accent" /></span>
                <div className="surface h-full p-7">
                  <p className="text-sm text-accent">{m.when}</p>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight">{m.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{m.text}</p>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
