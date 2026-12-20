"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function Reveal({
  children, delay = 0, y = 40, x = 0, className = "", as = "div",
}: { children: ReactNode; delay?: number; y?: number; x?: number; className?: string; as?: "div" | "li" | "p" | "span" }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, x, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}

/** Letter-by-letter cinematic text reveal (words never break mid-word). */
export function SplitText({
  text, className = "", delay = 0, stagger = 0.045, play = true, once = true,
}: { text: string; className?: string; delay?: number; stagger?: number; play?: boolean; once?: boolean }) {
  let idx = 0;
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden="true">
          {Array.from(word).map((ch) => {
            const i = idx++;
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: "0.6em", filter: "blur(12px)" }}
                animate={play ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
                whileInView={play ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] }}
              >
                {ch}
              </motion.span>
            );
          })}
          {w < words.length - 1 && <span className="inline-block">{"\u00A0"}</span>}
        </span>
      ))}
    </span>
  );
}
