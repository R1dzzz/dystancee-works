"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; r: number; vy: number; ph: number; sp: number; z: number; violet: boolean };

/** Animated cinematic backdrop: drifting gold/violet aurora + floating gold dust. */
export default function BackgroundFX() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, mx = 0, my = 0, tx = 0, ty = 0;
    let parts: P[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const init = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(140, Math.floor((w * h) / 12000));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.6 + 0.3, vy: Math.random() * 0.28 + 0.04,
        ph: Math.random() * Math.PI * 2, sp: Math.random() * 0.02 + 0.006,
        z: Math.random() * 0.9 + 0.1, violet: Math.random() < 0.22,
      }));
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        p.y -= p.vy * (reduced ? 0 : 1);
        p.ph += p.sp;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        const x = p.x + Math.sin(p.ph) * 14 * p.z + mx * 30 * p.z;
        const y = p.y + my * 20 * p.z;
        const a = (0.25 + 0.55 * Math.abs(Math.sin(p.ph * 1.7))) * p.z;
        const col = p.violet ? "168,132,255" : "232,200,114";
        const g = ctx.createRadialGradient(x, y, 0, x, y, p.r * 6);
        g.addColorStop(0, `rgba(${col},${a})`);
        g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, p.r * 6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      if (!reduced) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => { tx = e.clientX / w - 0.5; ty = e.clientY / h - 0.5; };
    init(); frame();
    window.addEventListener("resize", init);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", init); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void" aria-hidden="true">
      {/* base atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#1b0f33_0%,#0a0712_55%,#06040b_100%)]" />
      {/* drifting aurora blobs (gold × violet, never flat purple) */}
      <div className="absolute -left-[10vw] -top-[10vh] h-[70vw] w-[70vw] animate-drift1 rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(212,175,55,.22), rgba(212,175,55,0) 62%)" }} />
      <div className="absolute -right-[15vw] top-[10vh] h-[75vw] w-[75vw] animate-drift2 rounded-full opacity-80 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(124,77,255,.26), rgba(91,52,184,.08) 45%, rgba(124,77,255,0) 65%)" }} />
      <div className="absolute bottom-[-25vh] left-[15vw] h-[65vw] w-[65vw] animate-drift1 rounded-full opacity-60 blur-3xl [animation-delay:-9s]"
        style={{ background: "radial-gradient(circle, rgba(243,226,169,.14), rgba(168,100,255,.10) 40%, rgba(0,0,0,0) 65%)" }} />
      {/* architectural grid, fading outward */}
      <div className="absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(70%_60%_at_50%_30%,#000,transparent)]"
        style={{ backgroundSize: "72px 72px", backgroundImage: "linear-gradient(to right, rgba(212,175,55,.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,.05) 1px, transparent 1px)" }} />
      <canvas ref={ref} className="absolute inset-0" />
      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(6,4,11,.75)_100%)]" />
    </div>
  );
}
