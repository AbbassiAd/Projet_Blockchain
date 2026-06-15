/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#e0f0fe",
          200: "#bae0fd",
          300: "#7cc7fb",
          400: "#36abf7",
          500: "#0c8de7", // Cyber Blue
          600: "#006fca",
          700: "#0058a3",
          high: "#10b981", // Matrix Green
          warn: "#f59e0b", // Warning Gold
          danger: "#ef4444", // Alert Red
        },
        noir: {
          900: "#0f172a",
          950: "#020617",
          card: "rgba(15, 23, 42, 0.4)",
        }
      },
      fontFamily: {
        sans: ["'Outfit'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        'cyber': '0 0 20px rgba(12, 141, 231, 0.2), 0 0 40px rgba(12, 141, 231, 0.1)',
        'cyber-green': '0 0 20px rgba(16, 185, 129, 0.2)',
        'cyber-red': '0 0 20px rgba(239, 68, 68, 0.2)',
      },
      animation: {
        "scan": "scan 3s linear infinite",
        "orbit": "orbit 20s linear infinite",
        "float-delayed": "float 6s ease-in-out infinite 2s",
        "pulse-cyan": "pulse-cyan 2s infinite",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)", opacity: 0 },
          "50%": { opacity: 0.5 },
          "100%": { transform: "translateY(100%)", opacity: 0 },
        },
        orbit: {
          "from": { transform: "rotate(0deg) translateX(50px) rotate(0deg)" },
          "to": { transform: "rotate(360deg) translateX(50px) rotate(-360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-cyan": {
          "0%, 100%": { "box-shadow": "0 0 0 0 rgba(12, 141, 231, 0.4)" },
          "50%": { "box-shadow": "0 0 0 15px rgba(12, 141, 231, 0)" },
        }
      }
    },
  },
  plugins: [],
};
