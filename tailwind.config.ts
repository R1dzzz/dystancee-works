import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--foreground))" },
      },
      borderRadius: { lg: "1rem", md: "0.75rem", sm: "0.5rem" },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        orbit: { to: { transform: "rotate(360deg)" } },
        bars: { "0%,100%": { transform: "scaleY(.25)" }, "50%": { transform: "scaleY(1)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        scan: { from: { transform: "translateY(-100%)" }, to: { transform: "translateY(300%)" } },
        beam: { from: { "offset-distance": "0%" }, to: { "offset-distance": "100%" } },
        ping: { "75%,100%": { transform: "scale(2)", opacity: "0" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        orbit: "orbit 18s linear infinite",
        bars: "bars 1.4s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        scan: "scan 5s linear infinite",
      },
    },
  },
  plugins: [animate],
};
export default config;
