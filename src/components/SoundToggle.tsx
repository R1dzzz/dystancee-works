"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Ambient } from "@/lib/ambient";

const MUTE_KEY = "dw_sound_muted";

/** Music is on by default. If the browser blocks autoplay, it starts on the first tap, click or key press. */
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
    let muted = false;
    try { muted = localStorage.getItem(MUTE_KEY) === "1"; } catch {}
    const events = ["pointerup", "touchend", "keydown"] as const;
    const stop = () => events.forEach((e) => window.removeEventListener(e, start));
    function start(e: Event) {
      if (button.current?.contains(e.target as Node)) return;
      stop();
      if (wanted.current) void player.current?.play();
    }
    if (!muted) {
      set(true); // plays right away where autoplay is allowed
      events.forEach((e) => window.addEventListener(e, start));
    }

    const visibility = () => {
      if (!wanted.current) return;
      if (document.hidden) player.current?.pause();
      else void player.current?.play();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", visibility);
      player.current?.destroy();
      player.current = null;
    };
  }, [set]);

  const toggle = () => {
    // Shown as on but still blocked by the browser: this tap should start it, not mute it.
    if (on && player.current && !player.current.running) {
      void player.current.play();
      return;
    }
    const value = !on;
    try { localStorage.setItem(MUTE_KEY, value ? "0" : "1"); } catch {}
    set(value);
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
