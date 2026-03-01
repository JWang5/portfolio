/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#E8E2D2",
        ink: "#2C2C2C",
        sticky: "#FFEB3B",
        tape: "rgba(255, 255, 255, 0.4)",
        alert: "#FF5252",
        blueInk: "#1E88E5",
        folder: "#E6CE9E",
        paper: "#FDFBF7",
      },
      fontFamily: {
        typewriter: ['"Courier Prime"', "monospace"],
        hand: ['"Caveat"', "cursive"],
        sans: ['"Space Grotesk"', "sans-serif"],
        stamp: ['"Black Ops One"', "cursive"],
      },
      boxShadow: {
        float: "0 10px 20px rgba(0,0,0,0.15), 0 3px 6px rgba(0,0,0,0.10)",
      },
    },
  },
  plugins: [],
};
