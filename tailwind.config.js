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
        card: "#F4F2EC",
        cardBorder: "#E5E0D8",
        divider: "#D4D0C5",
        diploma: "#FFF8DC",
        diplomaBorder: "#D2B48C",
        diplomaInner: "#FDF5D3",
        diplomaText: "#5C4033",
        diplomaAccent: "#8B4513",
        yarn: "#D32F2F",
        pencilTip: "#E1C699",
        accent: "#646cffaa",
        accentReact: "#61dafbaa",
        muted: "#888888",
      },
      fontFamily: {
        typewriter: ['"Courier Prime"', "monospace"],
        hand: ['"Caveat"', "cursive"],
        sans: ['"Space Grotesk"', "sans-serif"],
        stamp: ['"Black Ops One"', "cursive"],
      },
      boxShadow: {
        float: "0 10px 20px rgba(0,0,0,0.15), 0 3px 6px rgba(0,0,0,0.10)",
        tape: "0 1px 3px rgba(0, 0, 0, 0.1)",
        alert: "0 0 8px rgba(239, 68, 68, 0.5)",
        modal:
          "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 0, 0, 0.05)",
      },
      dropShadow: {
        yarn: "2px 4px 2px rgba(0, 0, 0, 0.2)",
      },
    },
  },
  plugins: [],
};
