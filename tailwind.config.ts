import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#eaf0ff",
          100: "#dce8ff",
          300: "#8eb5fc",
          500: "#0057ff",
          700: "#16469f",
          900: "#0a2776",
          950: "#061947"
        },
        coral: {
          100: "#ffe2d7",
          200: "#ffc5b6",
          300: "#ff9d83",
          400: "#ff785f",
          500: "#f45d48",
          700: "#b9362d"
        },
        kelp: {
          100: "#dcefd8",
          200: "#bfe4bd",
          300: "#91c99a",
          400: "#6daf77",
          500: "#4a8f57",
          700: "#285a37"
        },
        sand: {
          50: "#f5f5f5",
          100: "#eee9dc",
          300: "#d8be86"
        },
        mist: {
          50: "#f5f5f5"
        },
        credential: {
          50: "#f7f3ff",
          100: "#eee7ff",
          300: "#cabdff",
          700: "#5f3dc4"
        }
      },
      borderRadius:{lg:"12px",xl:"12px","2xl":"22px","3xl":"22px"},
      boxShadow: {
        soft: "0 18px 60px rgba(10, 39, 118, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
