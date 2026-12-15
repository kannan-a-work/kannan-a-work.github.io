import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#08090b",
        "bg-soft": "#0c0e11",
        surface: "#111418",
        "surface-2": "#161a1f",
        border: "#1f242b",
        "border-strong": "#2b323b",
        fg: "#eef1f4",
        muted: "#9aa4af",
        faint: "#6b7580",
        accent: "#2dd4bf",
        "accent-strong": "#14b8a6",
        cyan: "#22d3ee",
        blue: "#3b82f6",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      fontSize: {
        // Fluid type scale
        "display": ["clamp(2.6rem, 1.4rem + 4.6vw, 6.25rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        "h2": ["clamp(2rem, 1.3rem + 2.6vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "lead": ["clamp(1.05rem, 0.95rem + 0.45vw, 1.3rem)", { lineHeight: "1.65" }],
      },
      maxWidth: {
        shell: "1920px",
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 40px -24px rgba(0,0,0,0.8)",
        glow: "0 0 0 1px rgba(45,212,191,0.35), 0 12px 40px -12px rgba(45,212,191,0.35)",
      },
      keyframes: {
        "enter": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "drift": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(4%, -6%, 0) scale(1.08)" },
        },
        "drift-alt": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(-5%, 5%, 0) scale(1.05)" },
        },
        "pulse-dot": {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "100%": { transform: "scale(2.6)", opacity: "0" },
        },
      },
      animation: {
        enter: "enter 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        drift: "drift 22s ease-in-out infinite",
        "drift-alt": "drift-alt 26s ease-in-out infinite",
        "pulse-dot": "pulse-dot 1.8s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
