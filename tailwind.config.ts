import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Gilroy"',
          "var(--font-outfit)",
          "var(--font-jura)",
          "system-ui",
          "sans-serif",
        ],
        gilroy: [
          '"Gilroy"',
          "var(--font-outfit)",
          "var(--font-jura)",
          "system-ui",
          "sans-serif",
        ],
        jura: ["var(--font-jura)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        accent: {
          DEFAULT: "#B45309",
          hover: "#92400E",
          subtle: "#D97706",
        },
      },
    },
  },
  plugins: [],
};

export default config;