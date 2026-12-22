"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Ambient } from "@/lib/ambient";

/** Music is off until the visitor turns it on. */
export default function SoundToggle() {
  const [on, setOn] = useState(false);
  const player = useRef<Ambient | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const wanted = useRef(false);

  const set = useCallback((value: boolean) => {
    wanted.current = value;
    setOn(value);
    if (value) {
      player.current ??= new Ambient();
      void player.current.play();
    } else player.current?.pause();
  }, []);

  useEffect(() => {
    const visibility = () => {
      if (!wanted.current) return;
      if (document.hidden) player.current?.pause();
      else void player.current?.play();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      player.current?.destroy();
      player.current = null;
    };
  }, []);

  const toggle = () => {
    set(!on);
  };

  return (
    <button ref={button} onClick={toggle} aria-pressed={on} aria-label={on ? "Turn music off" : "Turn music on"}
      className="fixed bottom-5 left-5 z-[110] flex h-11 items-center gap-2.5 rounded-full border border-white/15 bg-black/60 px-4 text-xs text-muted-foreground backdrop-blur-xl transition-colors hover:border-white/30 hover:text-foreground">
      <span className="flex h-3.5 items-end gap-[3px]" aria-hidden="true">
        {[0, 0.3, 0.6, 0.15].map((delay) => (
          <span key={delay} className={`h-full w-[2px] origin-bottom rounded-full bg-current ${on ? "animate-bars" : "scale-y-[0.25]"}`} style={{ animationDelay: `${delay}s` }} />
        ))}
      </span>
      {on ? "Sound on" : "Sound off"}
    </button>
  );
}
