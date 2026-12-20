import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#06040b",
        obsidian: "#0a0712",
        plum: "#150b24",
        violet: { deep: "#2a1450", glow: "#7c4dff" },
        gold: {
          DEFAULT: "#d4af37",
          light: "#f3e2a9",
          soft: "#e8c872",
          dark: "#9a7420",
        },
        mist: "#b9afc9",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        heading: ["var(--font-heading)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: { ultra: "0.3em", cinematic: "0.18em" },
      keyframes: {
        shimmer: { "0%": { backgroundPosition: "200% 0" }, "100%": { backgroundPosition: "-200% 0" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        drift1: {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(8vw,6vh,0) scale(1.15)" },
        },
        drift2: {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1.1)" },
          "50%": { transform: "translate3d(-9vw,-5vh,0) scale(0.95)" },
        },
        scan: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(100%)" } },
        pulseRing: { "0%": { transform: "scale(.8)", opacity: ".6" }, "100%": { transform: "scale(1.6)", opacity: "0" } },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        float: "float 7s ease-in-out infinite",
        spinSlow: "spinSlow 28s linear infinite",
        drift1: "drift1 26s ease-in-out infinite",
        drift2: "drift2 32s ease-in-out infinite",
        scan: "scan 4.5s linear infinite",
        pulseRing: "pulseRing 3.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
