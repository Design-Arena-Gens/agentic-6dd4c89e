import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./game/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "night-sky": "#0a0f1c",
        "dawn": "#f4c095",
        "neon": "#65f4ff",
        "oxide": "#3b4b5e"
      }
    }
  },
  plugins: []
};

export default config;
