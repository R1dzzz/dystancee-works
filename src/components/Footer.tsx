import { NAV, SITE } from "@/data/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Logo className="h-9 w-9" />
            <div>
              <p className="text-sm font-semibold tracking-tight">{SITE.name}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{SITE.slogan}</p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer">
            {NAV.map((n) => <a key={n.id} href={`/#${n.id}`} className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">{n.label}</a>)}
            <a href="/news" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">News</a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© 2021–2026 {SITE.name}. Formerly Rogue Logic Creations (RLC).</p>
          <a href="/?welcome=1" className="transition-colors hover:text-foreground">Replay welcome</a>
        </div>
      </div>
    </footer>
  );
}
