/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scan every HTML page (utility classes appear both in markup and inside
  // inline <script> template strings — Tailwind reads raw file text, so both
  // are captured).
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        // Brand palette (used as text-main-blue / border-main-red, etc.)
        "main-blue": "#003399",
        "main-red": "#cc0000",
        // Modern design system (homepage redesign)
        navy: {
          50: "#eef2fb",
          100: "#d9e2f5",
          600: "#1e3a8a",
          700: "#152e6e",
          800: "#0d1f4d",
          900: "#081334",
          950: "#040b22",
        },
        gold: {
          DEFAULT: "#d4af37",
          light: "#f2d57e",
          400: "#e8c45a",
          500: "#d4af37",
        },
      },
      fontFamily: {
        sans: ["Kantumruy Pro", "sans-serif"],
        moul: ["Moul", "serif"],
        // student_idcard.html uses Battambang
        battambang: ["Battambang", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(8, 19, 52, 0.18)",
        glass: "0 8px 32px rgba(8, 19, 52, 0.12)",
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
