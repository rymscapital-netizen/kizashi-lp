import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        obsidian: "#080B10",
        midnight: "#101820",
        gold: "#D4AF37",
        "gold-soft": "#E8C873",
        ivory: "#F3EEE3"
      },
      fontFamily: {
        serifjp: [
          "Noto Serif JP",
          "Yu Mincho",
          "Hiragino Mincho ProN",
          "serif"
        ],
        luxury: ["Cormorant Garamond", "Georgia", "serif"]
      },
      boxShadow: {
        gold: "0 0 40px rgba(212, 175, 55, 0.22)",
        device: "0 35px 90px rgba(0, 0, 0, 0.65)"
      },
      backgroundImage: {
        "gold-line":
          "linear-gradient(90deg, transparent, rgba(212,175,55,.85), transparent)",
        "washi-dark":
          "radial-gradient(circle at 20% 20%, rgba(212,175,55,.08), transparent 26%), radial-gradient(circle at 80% 0%, rgba(255,255,255,.05), transparent 28%), linear-gradient(135deg, rgba(255,255,255,.035) 0 1px, transparent 1px 12px)"
      },
      keyframes: {
        glowLine: {
          "0%, 100%": { opacity: "0.35", transform: "scaleX(.72)" },
          "50%": { opacity: "1", transform: "scaleX(1)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        "glow-line": "glowLine 4s ease-in-out infinite",
        float: "float 7s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
