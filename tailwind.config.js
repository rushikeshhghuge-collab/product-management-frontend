/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#08070a",
        surface: "#121014",
        raised: "#1a171b",
        line: "#2b2429",
        ash: "#9c9298",
        bone: "#f2eeee",
        signal: {
          50: "#fff1f2",
          100: "#ffd9dc",
          200: "#ffb3ba",
          300: "#ff8088",
          400: "#ff4d5a",
          500: "#ff1f3d",
          600: "#e00030",
          700: "#b30026",
          800: "#80001b",
          900: "#4d0010",
        },
      },
      fontFamily: {
        display: ["'Oswald'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,31,61,0.4), 0 0 24px rgba(255,31,61,0.25)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
