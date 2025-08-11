/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Đảm bảo dòng này chính xác
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'baloo': ['"Baloo 2"', 'cursive'],
      },
      colors: {
        'pastel-pink': '#FFD1DC',
        'pastel-blue': '#AEC6CF',
        'pastel-yellow': '#FFFACD',
        'brand': '#FF8FAB',
        'brand-dark': '#FB6F92',
      }
    },
  },
  plugins: [],
}
