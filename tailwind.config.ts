import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "var(--void)",
        deep: "var(--deep)",
        navy: "var(--navy)",
        elevated: "var(--elevated)",
        surface: "var(--surface)",
        brand: {
          pink: "var(--brand-pink)",
          purple: "var(--brand-purple)",
        },
        accent: {
          blue: "var(--brand-pink)", // Map blue to pink for the new theme
          "blue-light": "#ec4899",
          "blue-dark": "#be185d",
          cyan: "var(--brand-pink)",
        },
        status: {
          up: "var(--green)",
          warn: "var(--amber)",
          down: "var(--red)",
        },
        txt: {
          primary: "var(--text-100)",
          secondary: "var(--text-300)",
          muted: "var(--text-400)",
          dim: "var(--text-400)",
        },
        border: {
          dim: "var(--border-dim)",
          mid: "var(--border-mid)",
          bright: "var(--border-bright)",
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      borderRadius: {
        card: "20px",
        button: "14px",
        pill: "100px",
        badge: "6px",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-reverse": "marquee-reverse 30s linear infinite",
        shimmer: "shimmer 4s ease-in-out infinite",
        "pulse-line": "pulse-line 2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "200% center" },
          "50%": { backgroundPosition: "-200% center" },
        },
        "pulse-line": {
          "0%, 100%": { opacity: "0.3", transform: "scaleY(0.5)" },
          "50%": { opacity: "1", transform: "scaleY(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
