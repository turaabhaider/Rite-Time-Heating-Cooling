/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#101B2D",
        charcoal: "#182536",
        electric: "#1479E8",
        brightBlue: "#2997FF",
        ice: "#EAF4FF",
        lightGray: "#F4F6F9",
      },
      fontFamily: {
        display: ["Manrope", "Plus Jakarta Sans", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};