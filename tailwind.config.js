/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['"IBM Plex Sans Arabic"', '"IBM Plex Sans"', "Segoe UI", "sans-serif"],
        sans: ['"IBM Plex Sans Arabic"', '"IBM Plex Sans"', "Segoe UI", "sans-serif"],
      },
      colors: {
        navy: "#0f1147",
        primary: "#2b2585",
        sky: "#4e50ce",
        skylight: "#a5b4fc",
        pale: "#eef1fb",
        cream: "#f6f7fc",
        darkbg: "#0a0b1f",
        darksurface: "#14163a",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(43, 37, 133, 0.14)",
        lift: "0 20px 60px rgba(43, 37, 133, 0.28)",
      },
    },
  },
  plugins: [],
};
