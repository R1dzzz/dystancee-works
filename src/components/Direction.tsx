import { BlurFade } from "@/components/ui/blur-fade";
import { DIRECTION } from "@/data/site";
import Logo from "./Logo";
import SectionHead from "./SectionHead";

function Story() {
  return (
    <div className="absolute inset-x-5 bottom-5 space-y-2.5">
      {[78, 100, 64, 88].map((w, i) => (
        <div key={i} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${i === 1 ? "border-white/25 bg-white/[0.09]" : "border-white/[0.06] bg-white/[0.02]"}`}>
          <span className={`h-2 w-2 rounded-full ${i === 1 ? "bg-accent" : "bg-white/25"}`} />
          <span className="h-1.5 rounded-full bg-white/25" style={{ width: `${w}%` }} />
        </div>
      ))}
    </div>
  );
}
function World() {
  return (
    <div className="absolute inset-x-0 bottom-0 flex h-[55%] items-center justify-center">
      <div className="relative h-36 w-36">
        <span className="absolute inset-0 rounded-full border border-white/10" />
        <span className="absolute inset-5 rounded-full border border-white/10" />
        <span className="absolute inset-10 rounded-full border border-white/20 bg-white/[0.04]" />
        <span className="absolute inset-0 animate-orbit"><span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" /></span>
        <span className="absolute inset-5 animate-orbit [animation-direction:reverse] [animation-duration:11s]"><span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" /></span>
      </div>
    </div>
  );
}
function Action() {
  return (
    <div className="absolute inset-x-6 bottom-8 flex h-24 items-end justify-between gap-1.5">
      {Array.from({ length: 16 }).map((_, i) => (
        <span key={i} className="w-full origin-bottom animate-bars rounded-full bg-gradient-to-t from-white/10 to-white/70" style={{ height: `${40 + ((i * 37) % 60)}%`, animationDelay: `${i * 0.09}s` }} />
      ))}
    </div>
  );
}
function IP() {
  return (
    <div className="absolute inset-x-0 bottom-0 flex h-[55%] items-center justify-center">
      <div className="flex h-24 w-24 animate-floaty items-center justify-center rounded-[1.6rem] border border-white/15 bg-gradient-to-b from-white/15 to-white/[0.02] shadow-[0_20px_50px_-12px_rgba(255,255,255,0.2)]">
        <Logo className="h-14 w-14" />
      </div>
    </div>
  );
}
const VISUALS = [Story, World, Action, IP];

export default function Direction() {
  return (
    <section id="direction" className="section">
      <SectionHead badge="Creative direction" title="Games we want to make" text="Four directions guide every project, from first idea to final build." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DIRECTION.map((d, i) => {
          const V = VISUALS[i];
          return (
            <BlurFade key={d.title} delay={i * 0.08}>
              <article className="surface group relative h-[26rem] overflow-hidden p-6 transition-colors duration-500 hover:border-white/20">
                <h3 className="text-center text-lg font-medium tracking-tight">{d.title}</h3>
                <p className="mx-auto mt-3 max-w-[15rem] text-center text-[13px] leading-relaxed text-muted-foreground">{d.text}</p>
                <V />
              </article>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}
