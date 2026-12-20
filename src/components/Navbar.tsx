"use client";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/data/site";
import Logo from "./Logo";

export default function Navbar({ ready }: { ready: boolean }) {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <motion.header initial={{ y: -90, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-gold/10 bg-void/70 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-violet-glow via-gold to-gold-light" />
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#home" className="group flex items-center gap-3" aria-label={`${SITE.name} home`}>
          <Logo className="h-8 w-8 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110" />
          <span className="font-heading text-sm font-extrabold uppercase tracking-cinematic text-gold-light">{SITE.short}
            <span className="ml-2 hidden font-medium text-mist/70 sm:inline">Works</span></span>
        </a>

        <nav className="hidden items-center gap-8 xl:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}
              className={`relative font-heading text-[11px] font-medium uppercase tracking-cinematic transition-colors hover:text-gold-light ${active === n.id ? "text-gold-light" : "text-mist"}`}>
              {n.label}
              {active === n.id && <motion.span layoutId="nav-underline" className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="#soon" className="btn-ghost hidden !px-5 !py-2.5 !text-[10px] md:inline-flex">Coming Soon</a>
          <button onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open} className="p-2 xl:hidden">
            <span className="flex w-6 flex-col gap-1.5">
              <span className={`h-[1.5px] bg-gold-light transition-all duration-300 ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`h-[1.5px] bg-gold-light transition-all duration-300 ${open ? "-translate-y-[4px] -rotate-45" : "w-4/5 self-end"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 top-20 flex flex-col justify-between bg-void/95 p-8 backdrop-blur-2xl xl:hidden">
            <nav className="mt-6 flex flex-col gap-5">
              {NAV.map((n, i) => (
                <motion.a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.6 }}
                  className="gold-text font-display text-3xl font-semibold uppercase tracking-wider">{n.label}</motion.a>
              ))}
            </nav>
            <p className="font-heading text-[10px] uppercase tracking-ultra text-mist/60">{SITE.slogan}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
