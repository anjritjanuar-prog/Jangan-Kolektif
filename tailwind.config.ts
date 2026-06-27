import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0c0c0a",
        paper: "#ffffff",
        muted: "#eeeeea",
        accent: "#c8ff00"
      },
      fontFamily: {
        sans: ["General Sans", "Arial", "Helvetica", "sans-serif"],
        display: ["Archivo Black", "Arial Black", "Arial", "Helvetica", "sans-serif"]
      },
      boxShadow: {
        hard: "6px 6px 0 #0c0c0a"
      }
    }
  },
  plugins: []
};

export default config;
