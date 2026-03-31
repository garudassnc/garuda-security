/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold:      "#D4AF37",
        "gold-light": "#F0CF6A",
        "gold-dark":  "#A8860A",
        brand: {
          black: "#0B0B0B",
          dark:  "#121212",
          dark2: "#1A1A1A",
        },
      },
      fontFamily: {
        serif:     ["Poppins", "system-ui", "sans-serif"],
        condensed: ["Poppins", "system-ui", "sans-serif"],
        body:      ["Inter", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition:  "200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        shimmer:   "shimmer 4s linear infinite",
        float:     "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
