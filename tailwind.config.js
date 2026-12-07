/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        info: "#0084BD",
        success: "#4FA21C",
        warning: "#D17A13",
        "border-dark": "#414141",
        surface: '#FFDD2D',
        primary: '#414141'
      },
    },
  },
  plugins: [],
};
