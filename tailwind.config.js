/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'theme-fg': 'var(--theme-fg)',
        'theme-bg': 'var(--theme-bg)',
      }
    },
  },
  plugins: [],
}