/** @type {import('tailwindcss').Config} */
// tailwind.config.js
module.exports = {
  darkMode: 'class', // هاد بديل @custom-variant dark بالـ v3
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['"IBM Plex Sans Arabic"', "sans-serif"],
        sans: ['"IBM Plex Sans Arabic"', "sans-serif"],
      },
      colors: {
        navy: "#03045e",
        primary: "#0077b6",
        sky: "#00b4d8",
        skylight: "#90e0ef",
        pale: "#caf0f8",
        cream: "#f0f8ff",
        darkbg: "#070d1f",
        darksurface: "#0e1a35",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(0, 119, 182, 0.12)",
        lift: "0 20px 60px rgba(0, 119, 182, 0.18)",
      },
    },
  },
plugins: [
    require('@tailwindcss/line-clamp'), // فقط للنسخ الأقدم من v3.3
  ],};
// tailwind.config.js
 