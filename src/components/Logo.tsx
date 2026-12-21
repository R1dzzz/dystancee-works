import { useId } from "react";

/** Brand mark: two bright shards and a silver wing. `tone="gold"` swaps in the champagne accent. */
export default function Logo({ className = "", tone = "mono" }: { className?: string; tone?: "mono" | "gold" }) {
  const id = useId().replace(/:/g, "");
  const a = tone === "gold" ? ["#fff3c4", "#d9b85c"] : ["#ffffff", "#c9c9cf"];
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`a${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a[0]} /><stop offset="1" stopColor={a[1]} /></linearGradient>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d4d4d8" /><stop offset="1" stopColor="#71717a" /></linearGradient>
      </defs>
      <path d="M33 27 L48 27 L48 41 Z" fill={`url(#a${id})`} />
      <path d="M32 34 L48 44 L48 72 Z" fill={`url(#a${id})`} />
      <path d="M50 30 L68 21 L68 26 L56 49 L60 54 L50 77 Z" fill={`url(#b${id})`} />
    </svg>
  );
}
