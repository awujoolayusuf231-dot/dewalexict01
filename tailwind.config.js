/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        navy: "#101B35",
        bluebrand: "#3158D5",
        orangebrand: "#FF6B3D",
        cloud: "#F5F7FA",
        charcoal: "#182230",
        greybrand: "#667085",
        borderbrand: "#E5E9F0"
      },
      fontFamily: {
        heading: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};
