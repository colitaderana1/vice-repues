/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",           // Todos los HTML en la raíz
    "./src/**/*.{js,html}", // Archivos en src
    "./script.js"         // Tu archivo JS principal
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}