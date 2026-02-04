/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        karbon: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981", // Primary Emerald
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22",
        },
        dark: "#0f172a",
        neon: {
            green: "#39ff14",
            pink: "#ff00ff",
            blue: "#00ffff",
        },
        mint: {
            light: "#a7f3d0",
            DEFAULT: "#10b981",
            dark: "#047857"
        },
        surface: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"],
      },
      animation: {
        "slide-up": "slideUp 0.3s ease-out",
        "fade-in": "fadeIn 0.5s ease-out",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s infinite",
      },
      keyframes: {
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
            "0%, 100%": { transform: "translateY(0)" },
            "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
            "0%, 100%": { boxShadow: "0 0 10px #10b981" },
            "50%": { boxShadow: "0 0 25px #34d399" },
        }
      },
    },
  },
  plugins: [],
};
