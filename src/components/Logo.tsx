import { useId } from "react";

export default function Logo({ className = "", glow = false }: { className?: string; glow?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true"
      style={glow ? { filter: "drop-shadow(0 0 18px rgba(212,175,55,.45))" } : undefined}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".55" stopColor="#d4af37" />
          <stop offset="1" stopColor="#9a7420" />
        </linearGradient>
        <linearGradient id={`v${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9b6ff" />
          <stop offset="1" stopColor="#6a3fd6" />
        </linearGradient>
      </defs>
      <path d="M33 27 L48 27 L48 41 Z" fill={`url(#g${id})`} />
      <path d="M32 34 L48 44 L48 72 Z" fill={`url(#g${id})`} />
      <path d="M50 30 L68 21 L68 26 L56 49 L60 54 L50 77 Z" fill={`url(#v${id})`} />
    </svg>
  );
}
