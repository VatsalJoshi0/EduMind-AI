/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy:   "#07112B",
        indigo: { DEFAULT: "#2A3FF0", dark: "#1B2DD4" },
        amber:  { DEFAULT: "#F59E0B", dark: "#D97706" },
        slate:  { light: "#F1F5FF" },
        body:   "#1E293B",
      },
      fontFamily: {
        sora: ["'Sora'", "sans-serif"],
        lora: ["'Lora'", "serif"],
      },
    },
  },
  plugins: [],
};
