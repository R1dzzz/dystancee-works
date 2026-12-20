"use client";
import { CONTACTS } from "@/data/site";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal><span className="eyebrow">09 / Contact</span></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-4xl font-bold uppercase leading-[1.05] md:text-7xl">Have an idea?<br /><span className="gold-text">Let&apos;s bring it to life.</span></h2>
        </Reveal>
        <Reveal delay={0.2}><p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-mist md:text-lg">We welcome conversations with developers, artists, collaborators, and potential partners who share our ambition for original games.</p></Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACTS.map((c, i) => {
            const inner = (
              <>
                <p className="mb-2 font-heading text-[10px] uppercase tracking-ultra text-mist/60">{c.label}</p>
                <p className="break-all font-heading text-xs font-semibold text-gold-light">{c.value}</p>
                <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </>
            );
            const cls = "glass group relative block overflow-hidden p-6 text-left transition-colors hover:border-gold/60";
            return (
              <Reveal key={c.label} delay={0.1 + i * 0.08}>
                {c.href ? <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a> : <div className={`${cls} opacity-70`}>{inner}</div>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
