import { Compass, Gamepad2, Layers } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import SectionHead from "./SectionHead";

const ITEMS = [
  { icon: Layers, title: "Original IP development", text: "Original universes, characters, stories, and game franchises." },
  { icon: Gamepad2, title: "Engaging, immersive gameplay", text: "Dynamic combat, progression, and worlds built to be played." },
  { icon: Compass, title: "Independent and long-term", text: "A studio built on passion, creativity, and steady growth." },
];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHead badge="About the studio" title="What is DYSTANCEE WORKS?"
        text="Established in 2021 as Rogue Logic Creations (RLC), a small community-driven project that grew into an independent game studio. DYSTANCEE WORKS is its next chapter: more ambition, original IP, and memorable interactive experiences." />
      <div className="grid gap-4 md:grid-cols-3">
        {ITEMS.map((it, i) => (
          <BlurFade key={it.title} delay={i * 0.08}>
            <div className="surface flex h-full items-center gap-5 p-6 transition-colors duration-500 hover:border-white/20">
              <span className="icon-tile"><it.icon className="h-5 w-5 text-white/85" strokeWidth={1.5} /></span>
              <div>
                <h3 className="text-[15px] font-medium leading-snug">{it.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{it.text}</p>
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
