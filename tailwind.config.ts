import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          800: "#2D3748",
        },
        navy: {
          DEFAULT: "#1A365D",
        },
        medical: {
          blue: "#3182CE",
          mint: "#319795",
        },
        highlight: {
          gray: "#F7FAFC",
          blue: "#EBF8FF",
        },
      },
    },
  },
  plugins: [],
};
export default config;
