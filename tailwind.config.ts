import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe6fe",
          200: "#bdd2fe",
          300: "#90b6fd",
          400: "#5d8df9",
          500: "#3b6ef3",
          600: "#2452e0",
          700: "#1d40b8",
          800: "#1c3793",
          900: "#1d3274",
          950: "#152355",
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
