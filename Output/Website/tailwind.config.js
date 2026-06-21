/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#05070D",
          panel: "#0E121A",
          line: "#1B2230",
        },
        cyan: {
          glow: "#00F5FF",
        },
        violet: {
          glow: "#9D4DFF",
        },
        ink: {
          DEFAULT: "#E8F1F8",
          muted: "#7C8A9A",
        },
        status: {
          go: "#39FF88",
          warn: "#FFB23F",
        },
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        mono: ["Space Mono", "monospace"],
        body: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.3em",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(0,245,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        glowCyan: "0 0 20px rgba(0,245,255,0.35), 0 0 60px rgba(0,245,255,0.08)",
        glowViolet: "0 0 20px rgba(157,77,255,0.35), 0 0 60px rgba(157,77,255,0.08)",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: 0.5 },
          "50%": { opacity: 1 },
        },
        radarSweep: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        scan: "scan 6s linear infinite",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
        radarSweep: "radarSweep 4s linear infinite",
      },
    },
  },
  plugins: [],
};