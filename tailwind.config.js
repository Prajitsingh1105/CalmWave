/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'wave-green': '#a8d5ba',
        'wave-blue': '#2d5a6e',
        'wave-soft': '#f0f7f4',
      },
    },
  },
  plugins: [],
}