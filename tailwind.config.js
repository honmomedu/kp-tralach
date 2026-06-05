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
      },
      fontFamily: {
        sans: ["Kantumruy Pro", "sans-serif"],
        moul: ["Moul", "serif"],
        // student_idcard.html uses Battambang
        battambang: ["Battambang", "sans-serif"],
      },
    },
  },
  plugins: [],
};
