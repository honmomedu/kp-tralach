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
        // Tokens previously defined inline in check-gems.html
        primary: "#6d28d9",
        secondary: "#3b82f6",
        accent: "#f59e0b",
      },
      fontFamily: {
        sans: ["Kantumruy Pro", "sans-serif"],
        heading: ["Kantumruy Pro", "sans-serif"],
        moul: ["Moul", "serif"],
        // check-gems.html uses Battambang for body copy
        battambang: ["Battambang", "sans-serif"],
      },
    },
  },
  plugins: [],
};
