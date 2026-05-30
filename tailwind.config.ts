import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#fffaf2",
        blush: "#f8d9dd",
        champagne: "#ecd2a3",
        rose: "#b76e79",
        petal: "#fff0f2",
        charcoal: "#2c2527",
        sage: "#72806f",
        linen: "#f7efe4"
      },
      boxShadow: {
        soft: "0 24px 70px rgba(90, 55, 58, 0.13)",
        glow: "0 18px 44px rgba(183, 110, 121, 0.2)"
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
