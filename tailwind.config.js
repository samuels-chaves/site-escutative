/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        primary: "#003f6d",
        secondary: "#51bfff",
        accent: "#36588e",
        light: "#ffffff",
      },

      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        slab: ["Roboto Slab", "serif"],
      },
    },
  },

  plugins: [],
};
