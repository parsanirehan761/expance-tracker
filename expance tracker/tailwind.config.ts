import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17152b",
        royal: "#4338CA",
        electric: "#7C3AED",
        navy: "#111827",
        gold: "#D4AF37",
        emerald: "#10B981",
        coral: "#F97316",
        pearl: "#F8FAFC",
        violet: {
          50: "#f5f2ff",
          100: "#ebe5ff",
          200: "#d8ccff",
          300: "#bda8ff",
          400: "#9d7aff",
          500: "#8052f5",
          600: "#6b39e5",
          700: "#592bcc",
          800: "#4825a5",
          900: "#3c2185",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-manrope)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 80px -36px rgba(53, 36, 115, 0.24)",
        card: "0 18px 50px -32px rgba(29, 21, 70, 0.2)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-9px)" },
        },
        aurora: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(12px,-12px,0) scale(1.04)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        aurora: "aurora 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
