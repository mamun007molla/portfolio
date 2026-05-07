/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        canvas: "#F8F9F7",
        surface: "#FFFFFF",
        sage: "#F2F7F2",
        ink: {
          900: "#0A0E0B",
          700: "#1F2522",
          500: "#5A6361",
          300: "#A3ABA8",
          200: "#D4D9D6",
        },
        border: "#E2E6E3",
        forest: {
          50: "#F2F7F2",
          100: "#DEEAE0",
          200: "#BFD3C2",
          300: "#94B59A",
          400: "#67916F",
          500: "#456E50",
          600: "#2F5B3E",
          700: "#244531",
          800: "#1A3324",
          900: "#0F1F16",
        },
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: 0, transform: "translateY(12px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.6 },
        },
      },
    },
  },
  plugins: [],
};
