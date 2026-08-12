import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070d",
          900: "#0a0e18",
          850: "#0e1422",
          800: "#131a2b",
          700: "#1b2438",
          600: "#28344d",
          500: "#3a4a68",
        },
        mist: {
          400: "#8a95ab",
          300: "#aab3c5",
          200: "#c8cfdc",
          100: "#e6e9ef",
          50: "#f5f6f9",
        },
        accent: {
          teal: "#3fd6c4",
          blue: "#4f8dff",
        },
        caution: "#e8b84b",
        stop: "#e2544a",
        go: "#4fbf7f",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
