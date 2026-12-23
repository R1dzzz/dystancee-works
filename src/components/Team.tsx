import { Crown, UserPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { TEAM } from "@/data/site";
import SectionHead from "./SectionHead";

export default function Team() {
  return (
    <section id="team" className="section">
      <SectionHead badge="The team" title="People behind the vision"
        text="Three founders who started as Rogue Logic Creations in 2021, joined in 2026 by a new member of the core team." />

      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((m, i) => {
          const founder = m.role === "Founder";
          const Icon = founder ? Crown : UserPlus;
          return (
            <BlurFade key={m.name} delay={i * 0.08} className="h-full">
              <article className="surface group flex h-full flex-col items-center px-5 py-8 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-white/25">
                {founder && <BorderBeam />}
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-white/15 to-white/[0.02] text-3xl font-medium tracking-tight shadow-[inset_0_1px_0_rgba(255,255,255,.15)] transition-transform duration-500 group-hover:scale-105">
                  <span className="text-fade">{m.initials}</span>
                </div>
                <Badge className={`mt-6 ${founder ? "border-accent/40 bg-accent/10 text-accent" : ""}`}>
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />{m.role}
                </Badge>
                {/* fixed two-line height keeps every card aligned */}
                <h3 className="mt-4 flex min-h-[3.5rem] items-center text-balance text-xl font-medium leading-snug tracking-tight">{m.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{m.since}</p>
                <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">{m.note}</p>
              </article>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}
