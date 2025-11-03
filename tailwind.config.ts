import type { Config } from "tailwindcss";
const colors = require('tailwindcss/colors')

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ...colors,
        primary: "#0D9488", // Deep Teal
        secondary: "#14B8A6", // Bright Teal
        accent: "#22D3EE", // Light Cyan
      },
    },
  },
  plugins: [require("tailgrids/plugin")],
};
export default config;
