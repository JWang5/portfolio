/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{astro,html,js,ts,jsx,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#E8E2D2",
        ink: "#2C2C2C",
        muted: "#687280",
        blueInk: "#1E88E5",
        border: "#d1d5db",
        sticky: "#FFEB3B",
        tape: "rgba(255, 255, 255, 0.6)",
        alert: "#FF5252",
        folder: "#f5f0e7",
        paper: "#FDFBF7",
        card: "#ffffff",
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
