/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        // "Anadolu Sanayi" renk paleti — bkz. yolharitasısimseklergrup.md
        anthracite: {
          950: "#1c1915",
          900: "#221e19",
          800: "#2b2620",
          700: "#3a332a",
        },
        wheat: {
          300: "#e8c97a",
          400: "#ddb35b",
          500: "#c99a3b",
          600: "#b8862e",
          700: "#96701f",
        },
        terracotta: {
          300: "#e3a688",
          400: "#d08159",
          500: "#a8522f",
          600: "#8f4527",
          700: "#733820",
        },
        harvest: {
          300: "#c3d19e",
          400: "#a6b87e",
          500: "#74804a",
          600: "#5f6a3c",
        },
        cream: {
          50: "#f8f4ec",
          100: "#f3ede3",
          300: "#d9d0c0",
          400: "#b9af9e",
          500: "#8a8070",
          600: "#6b6152",
        },
      },
    },
  },
  plugins: [],
};
