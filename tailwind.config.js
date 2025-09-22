/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        'primary':'#C778DD',
        'secondary':'#282C33',
        'clrgray': '#ABB2BF'
      },
      fontFamily:{
        'primary' : ["Fira Code", "serif"]
      },
      animation: {
        wiggle: 'wiggle 1s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}