"use client";
import { NAV, SITE } from "@/data/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-gold/10 bg-void/70 px-6 py-16 backdrop-blur-xl md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 border-b border-white/[0.06] pb-12 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <Logo glow className="h-11 w-11" />
            <div>
              <p className="font-heading text-sm font-extrabold uppercase tracking-cinematic text-gold-light">{SITE.name}</p>
              <p className="mt-1 font-heading text-[10px] uppercase tracking-ultra text-mist/60">{SITE.slogan}</p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Footer">
            {NAV.map((n) => <a key={n.id} href={`#${n.id}`} className="font-heading text-[10px] uppercase tracking-cinematic text-mist transition-colors hover:text-gold-light">{n.label}</a>)}
          </nav>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-[11px] text-mist/70 sm:flex-row">
          <p>© 2021–2026 {SITE.name}. Formerly Rogue Logic Creations (RLC).</p>
          <div className="flex items-center gap-6">
            <a href="/?welcome=1" className="font-heading text-[10px] uppercase tracking-ultra text-gold/70 transition-colors hover:text-gold">Replay Welcome</a>
            <p className="font-heading text-[10px] uppercase tracking-ultra text-gold/50">{SITE.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
