"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LINKS, NAV, SITE } from "@/data/site";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";

const MotionLink = motion.create(Link);

export default function Navbar({ ready }: { ready: boolean }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Section anchors only work on the home page, so prefix them elsewhere.
  const base = pathname === "/" ? "" : "/";

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <motion.header initial={{ y: -60, opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="flex w-full max-w-5xl items-center justify-between rounded-full border border-white/10 bg-black/50 py-2 pl-5 pr-2 backdrop-blur-xl">
        <Link href={`${base}#home`} className="flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
          <Logo className="h-6 w-6" />
          <span className="text-sm font-semibold tracking-tight">{SITE.name}</span>
        </Link>
        <nav className="hidden items-center lg:flex" aria-label="Primary">
          {LINKS.slice(1, -1).map((n) => {
            const current = pathname === n.href;
            const on = current || (pathname === "/" && active === n.id);
            return (
              <Link key={n.id} href={n.href.startsWith("/#") && !base ? n.href.slice(1) : n.href} aria-current={current ? "page" : undefined}
                className={`relative rounded-full px-2.5 py-2 text-[13px] transition-colors hover:text-foreground ${on ? "text-foreground" : "text-muted-foreground"}`}>
                {on && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.08]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{n.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1">
          <Button size="sm" className="hidden sm:inline-flex" asChild><Link href={`${base}#contact`}>Contact</Link></Button>
          <button onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open} className="rounded-full p-2.5 lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 -z-10 flex flex-col justify-center bg-black/95 px-8 backdrop-blur-2xl lg:hidden">
            <nav className="flex flex-col gap-4">
              {LINKS.map((n, i) => (
                <MotionLink key={n.id} href={n.href.startsWith("/#") && !base ? n.href.slice(1) : n.href} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.05 }}
                  className="text-3xl font-medium tracking-tight">{n.label}</MotionLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
