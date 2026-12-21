"use client";
import { useEffect, useRef } from "react";

/** Monochrome wireframe terrain: a flat road at the centre, ridged waves rising on both sides. */
export default function WaveField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, raf = 0, visible = true, mx = 0, tx = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const smooth = (x: number) => x * x * (3 - 2 * x);

    const draw = (time: number) => {
      mx += (tx - mx) * 0.05;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2 + mx * 40;
      const horizon = h * 0.46;
      const rows = 44;
      const t = time * 0.00022;

      // converging road lines
      ctx.lineWidth = 1;
      for (let k = -14; k <= 14; k++) {
        const x2 = cx + k * (w / 18);
        const g = ctx.createLinearGradient(0, horizon, 0, h);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(1, `rgba(255,255,255,${0.12 - Math.abs(k) * 0.004})`);
        ctx.strokeStyle = g;
        ctx.beginPath(); ctx.moveTo(cx + k * 6, horizon); ctx.lineTo(x2 * 1.9 - cx * 0.9, h); ctx.stroke();
      }

      // wave rows, far to near
      for (let i = 0; i < rows; i++) {
        const d = i / (rows - 1);
        const y0 = horizon + (h - horizon) * Math.pow(d, 1.7);
        const amp = 6 + d * d * h * 0.34;
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 10) {
          const side = Math.min(1, Math.abs(x - cx) / (w * 0.5));
          const ridge = smooth(Math.max(0, side - 0.12) / 0.88);
          const wave = Math.sin(x * 0.0042 + t * 5 + d * 5) * 0.6 + Math.sin(x * 0.011 - t * 3 + d * 9) * 0.4;
          const y = y0 - ridge * amp * (0.55 + 0.45 * wave) * (1 + d * 0.4);
          x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(255,255,255,${0.04 + d * 0.3})`;
        ctx.lineWidth = 0.6 + d * 0.8;
        ctx.stroke();
      }
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    const onMove = (e: PointerEvent) => { tx = e.clientX / window.innerWidth - 0.5; };

    resize(); io.observe(canvas);
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove); };
  }, []);

  return <canvas ref={ref} className={`absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />;
}
