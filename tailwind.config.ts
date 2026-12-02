import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        forge: {
          void: "#050505",
          graphite: "#17191D",
          surface: "#17191D",
          gunmetal: "#454A50",
          chrome: "#E1E4E8",
          "electric-blue": "#E1E4E8",
          "ice-blue": "#FFFFFF",
          "muted-text": "#AEB4BC",
          "primary-text": "#FFFFFF",
        },
        border: "hsl(var(--border))",
        card: "hsl(var(--card))",
        cardForeground: "hsl(var(--card-foreground))",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Space Grotesk", "Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Sora", "sans-serif"],
        serif: ["Instrument Serif", "Georgia", "serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 25s linear infinite",
        "spin-reverse": "spin-reverse 35s linear infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s infinite linear",
        "portal-glow": "portalGlow 3s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        portalGlow: {
          "0%": { filter: "drop-shadow(0 0 20px rgba(225, 228, 232, 0.18))" },
          "100%": { filter: "drop-shadow(0 0 42px rgba(255, 255, 255, 0.4))" },
        },
        "spin-reverse": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
      },
      boxShadow: {
        "forge-glow": "0 0 40px rgba(225, 228, 232, 0.14)",
        "chrome-edge": "inset 0 1px 1px 0 rgba(255, 255, 255, 0.16), 0 10px 30px rgba(0, 0, 0, 0.85)",
      },
    },
  },
  plugins: [],
};

export default config;
