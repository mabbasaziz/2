import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#13ec5b",
        "background-light": "#F3F4F6",
        "background-dark": "#1F2937",
        "surface-light": "#ffffff",
        "surface-dark": "#1a2c20",
        "text-light-primary": "#0d1b12",
        "text-dark-primary": "#f0fdf4",
        "text-light-secondary": "#4c9a66",
        "text-dark-secondary": "#a3e6b7",
        "border-light": "#cfe7d7",
        "border-dark": "#2d543a",
        "input-bg-light": "#e7f3eb",
        "input-bg-dark": "#22412c",
      },
      fontFamily: {
        display: [
          "var(--font-lexend)",
          "var(--font-noto-sans-arabic)",
          "var(--font-cairo)",
          "Tajawal",
        ],
      },
      borderRadius: {
        DEFAULT: "0.75rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      width: {
        main: "calc(100% - 16rem)",
      },
    },
  },
  plugins: [],
};
export default config;
