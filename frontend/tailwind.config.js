/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'agri-green': '#2e7d32',
        'agri-light': '#f1f8e9',
        'agri-dark': '#1b5e20',
      }
    },
  },
  plugins: [],
}
