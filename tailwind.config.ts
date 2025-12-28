import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#05060a",
        surface: "#10121a",
        accent: {
          50: "#e2eeff",
          100: "#bcd5ff",
          200: "#8dbaff",
          300: "#5d9eff",
          400: "#3788ff",
          500: "#0b70ff",
          600: "#0058cc",
          700: "#004399",
          800: "#002f66",
          900: "#001a33",
        },
      },
      boxShadow: {
        glow: "0 0 30px rgba(11, 112, 255, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
