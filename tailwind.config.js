/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Tajawal', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
        kufi: ['"Reem Kufi"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
