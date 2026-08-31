/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        boosta: {
          navy: '#0B1F3A',
          blue: '#0B63CE',
          teal: '#00A99D',
          sky: '#E8F1FC',
        },
      },
    },
  },
  plugins: [],
}
