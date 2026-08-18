/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0B0F19",
        surface: "#0F1524",
        "surface-2": "#131A2C",
        line: "rgba(255,255,255,0.08)",
        ink: "#E8EBF5",
        muted: "#8A93AC",
        faint: "#5B6382",
        blue: "#3B82F6",
        cyan: "#22D3EE",
        violet: "#A855F7",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(59,130,246,0.35)",
        "glow-violet": "0 0 60px -15px rgba(168,85,247,0.35)",
        card: "0 8px 40px -12px rgba(0,0,0,0.55)",
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg,#3B82F6 0%,#22D3EE 50%,#A855F7 100%)",
        "grad-radial": "radial-gradient(circle at center, var(--tw-gradient-stops))",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        orbit: "orbit 18s linear infinite",
        "orbit-rev": "orbit-rev 22s linear infinite",
        blob: "blob 14s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg) translateX(var(--r)) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(var(--r)) rotate(-360deg)" },
        },
        "orbit-rev": {
          "0%": { transform: "rotate(360deg) translateX(var(--r)) rotate(-360deg)" },
          "100%": { transform: "rotate(0deg) translateX(var(--r)) rotate(0deg)" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-40px) scale(1.1)" },
          "66%": { transform: "translate(-20px,20px) scale(0.95)" },
        },
      },
    },
  },
  plugins: [],
};
