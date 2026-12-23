import { AtSign, CirclePlay, GitBranch, Mail } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { CONTACTS } from "@/data/site";
import SectionHead from "./SectionHead";

const ICONS = [Mail, AtSign, CirclePlay, GitBranch];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <SectionHead badge="Contact" title="Have an idea? Let's build it." text="We welcome conversations with developers, artists, collaborators, and partners who share our ambition for original games." />
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {CONTACTS.map((c, i) => {
          const Icon = ICONS[i];
          const body = (
            <>
              <span className="icon-tile mb-6"><Icon className="h-5 w-5 text-white/85" strokeWidth={1.5} /></span>
              <p className="text-xs text-muted-foreground">{c.label}</p>
              <p className="mt-1 break-all text-sm font-medium">{c.value}</p>
            </>
          );
          const cls = "surface block h-full p-6 transition-colors duration-500";
          return (
            <BlurFade key={c.label} delay={i * 0.07}>
              {c.href ? <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${cls} hover:border-white/25`}>{body}</a> : <div className={`${cls} opacity-60`}>{body}</div>}
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}
